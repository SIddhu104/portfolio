import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { StoredFile, toUint8Array } from "@/models/StoredFile";

export const runtime = "nodejs";

export async function GET(
  _req: NextRequest,
  props: { params: Promise<{ id: string }> }
) {
  const { id } = await props.params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Resume not found" }, { status: 404 });
  }

  const db = await connectDB();
  if (!db) {
    return NextResponse.json(
      { error: "Resume storage is unavailable. Check the MongoDB configuration." },
      { status: 503 }
    );
  }

  const file = await StoredFile.findById(id).lean();
  if (!file) {
    return NextResponse.json({ error: "Resume not found" }, { status: 404 });
  }

  return new Response(toUint8Array(file.data), {
    headers: {
      "Content-Type": file.contentType || "application/pdf",
      "Content-Disposition": `inline; filename="${file.filename || "resume.pdf"}"`,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
