import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { connectDB, hasDB } from "@/lib/db";
import { Asset } from "@/lib/models";
const OK = ["image/jpeg", "image/png", "image/webp", "image/gif", "application/pdf"];
export async function POST(req: Request) {
  if (!isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDB()) return NextResponse.json({ error: "MONGODB_URI is not set" }, { status: 503 });
  const f = (await req.formData()).get("file");
  if (!(f instanceof File)) return NextResponse.json({ error: "No file" }, { status: 400 });
  if (!OK.includes(f.type)) return NextResponse.json({ error: "Only JPG, PNG, WebP, GIF or PDF" }, { status: 415 });
  if (f.size > 4 * 1024 * 1024) return NextResponse.json({ error: "File is over 4 MB" }, { status: 413 });
  await connectDB();
  const d = await Asset.create({ name: f.name.slice(0, 120), mime: f.type, data: Buffer.from(await f.arrayBuffer()) });
  return NextResponse.json({ url: `/api/asset/${d._id}` });
}
