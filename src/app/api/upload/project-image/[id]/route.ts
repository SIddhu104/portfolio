import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { ProjectImage } from "@/models/ProjectImage";
import { toUint8Array } from "@/models/StoredFile";

export const runtime = "nodejs";

export async function GET(
  _req: NextRequest,
  props: { params: Promise<{ id: string }> }
) {
  const { id } = await props.params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }

  const db = await connectDB();
  if (!db) {
    return NextResponse.json(
      { error: "Image storage is unavailable. Check the MongoDB configuration." },
      { status: 503 }
    );
  }

  const image = await ProjectImage.findById(id).lean();
  if (!image) {
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }

  return new Response(toUint8Array(image.data), {
    headers: {
      "Content-Type": image.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
