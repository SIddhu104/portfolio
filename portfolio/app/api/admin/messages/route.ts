import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { connectDB, hasDB } from "@/lib/db";
import { Message } from "@/lib/models";
export async function GET() {
  if (!isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDB()) return NextResponse.json({ messages: [] });
  await connectDB();
  return NextResponse.json({ messages: await Message.find().sort({ createdAt: -1 }).limit(50).lean() });
}
