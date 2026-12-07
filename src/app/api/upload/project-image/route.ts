import { NextRequest, NextResponse } from "next/server";
import { getAdminFromRequest } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { ProjectImage } from "@/models/ProjectImage";
import path from "path";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    // 1. Authenticate admin user
    const admin = getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    // 2. Parse uploaded form data
    const formData = await req.formData();
    const file = formData.get("image") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No image file provided" }, { status: 400 });
    }

    // 3. Validate file type
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    const allowedExts = [".jpg", ".jpeg", ".png", ".webp"];
    const ext = path.extname(file.name).toLowerCase();
    if (!allowedTypes.includes(file.type) && !allowedExts.includes(ext)) {
      return NextResponse.json(
        { error: "Invalid file type. Only JPG, PNG, and WebP images are allowed." },
        { status: 400 }
      );
    }

    // 4. Maximum size check (5MB limit)
    const MAX_SIZE = 5 * 1024 * 1024; // 5MB
    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: "Image exceeds 5MB limit." }, { status: 400 });
    }

    const db = await connectDB();
    if (!db) {
      return NextResponse.json(
        { error: "Image storage is unavailable. Check the MongoDB configuration." },
        { status: 503 }
      );
    }

    const contentTypes: Record<string, string> = {
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".png": "image/png",
      ".webp": "image/webp",
    };
    const image = await ProjectImage.create({
      contentType: contentTypes[ext] || file.type,
      data: Buffer.from(await file.arrayBuffer()),
    });
    const url = `/api/upload/project-image/${image.id}`;

    return NextResponse.json({
      success: true,
      message: "Project image uploaded successfully!",
      url,
    });
  } catch (err: unknown) {
    console.error("POST /api/upload/project-image error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to upload project image" },
      { status: 500 }
    );
  }
}
