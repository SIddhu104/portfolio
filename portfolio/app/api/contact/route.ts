import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB, hasDB } from "@/lib/db";
import { Message } from "@/lib/models";
const schema = z.object({ name: z.string().min(1).max(80), email: z.string().email().max(120), subject: z.string().max(120).default(""), message: z.string().min(5).max(2000), website: z.string().max(0).optional() });
const hits = new Map<string, number[]>();
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const now = Date.now(); const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600000);
  if (recent.length >= 3) return NextResponse.json({ error: "Too many messages. Try again later." }, { status: 429 });
  const p = schema.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Please check the form fields." }, { status: 400 });
  if (p.data.website) return NextResponse.json({ ok: true }); // honeypot
  if (!hasDB()) return NextResponse.json({ error: "Messages are not set up yet." }, { status: 503 });
  hits.set(ip, [...recent, now]);
  await connectDB();
  await Message.create({ ...p.data, ip });
  return NextResponse.json({ ok: true });
}
