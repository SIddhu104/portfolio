import crypto from "crypto";
import { NextResponse } from "next/server";
import { adminConfigured } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Admin } from "@/lib/models";
import { hashPassword } from "@/lib/password";

const tries = new Map<string, { n: number; t: number }>();

export async function POST(req: Request) {
  if (!adminConfigured()) {
    return NextResponse.json({ error: "Set MONGODB_URI and ADMIN_SECRET (16+ chars) in .env.local" }, { status: 500 });
  }

  await connectDB();
  if (await Admin.findOne().select("_id").lean()) {
    return NextResponse.json({ error: "Admin setup is already complete. Please sign in." }, { status: 409 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const now = Date.now();
  const previous = tries.get(ip);
  const fresh = previous && now - previous.t < 600000 ? previous : undefined;
  if (fresh && fresh.n >= 5) {
    return NextResponse.json({ error: "Too many attempts. Try again in 10 minutes." }, { status: 429 });
  }

  const body = await req.json().catch(() => ({}));
  const setupKey = typeof body.setupKey === "string" ? body.setupKey : "";
  const expected = Buffer.from(process.env.ADMIN_SECRET!);
  const provided = Buffer.from(setupKey);
  const validKey = provided.length === expected.length && crypto.timingSafeEqual(provided, expected);
  if (!validKey) {
    tries.set(ip, { n: (fresh?.n ?? 0) + 1, t: fresh?.t ?? now });
    return NextResponse.json({ error: "Invalid setup key" }, { status: 401 });
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (password.length < 10) {
    return NextResponse.json({ error: "Password must be at least 10 characters." }, { status: 400 });
  }

  try {
    await Admin.collection.createIndex({ ownerKey: 1 }, { unique: true, sparse: true });
    await Admin.create({
      ownerKey: "owner",
      email,
      passwordHash: hashPassword(password),
    });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === 11000) {
      return NextResponse.json({ error: "Admin setup is already complete. Please sign in." }, { status: 409 });
    }
    throw error;
  }

  tries.delete(ip);
  return NextResponse.json({ ok: true });
}
