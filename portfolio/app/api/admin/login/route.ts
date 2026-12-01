import { NextResponse } from "next/server";
import { adminConfigured, sign, COOKIE } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Admin } from "@/lib/models";
import { DUMMY_HASH, verifyPassword } from "@/lib/password";
const tries = new Map<string, { n: number; t: number }>();
export async function POST(req: Request) {
  if (!adminConfigured()) return NextResponse.json({ error: "Set MONGODB_URI and ADMIN_SECRET (16+ chars) in .env.local" }, { status: 500 });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const now = Date.now(); const r = tries.get(ip); const fresh = r && now - r.t < 600000 ? r : undefined;
  if (fresh && fresh.n >= 5) return NextResponse.json({ error: "Too many attempts. Try again in 10 minutes." }, { status: 429 });
  const body = await req.json().catch(() => ({}));
  const email = String(body.email ?? "").toLowerCase().trim(), password = String(body.password ?? "");
  await connectDB();
  const admin = await Admin.findOne({ email });
  const ok = verifyPassword(password, admin?.passwordHash ?? DUMMY_HASH) && Boolean(admin);
  if (!ok) {
    tries.set(ip, { n: (fresh?.n ?? 0) + 1, t: fresh?.t ?? now });
    return NextResponse.json({ error: "Wrong email or password" }, { status: 401 });
  }
  tries.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, sign(now + 7 * 864e5), { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 7 * 86400 });
  return res;
}
