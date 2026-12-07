import { NextRequest, NextResponse } from "next/server";
import { getAdminFromRequest } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { updateProfileData } from "@/lib/data-service";
import { StoredFile } from "@/models/StoredFile";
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

    // 3. Validate file type (must be image)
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

    // 5. Save image to MongoDB (works on read-only serverless filesystems like Vercel)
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

    const stored = await StoredFile.create({
      filename: file.name || `profile-avatar${ext || ".jpg"}`,
      contentType: contentTypes[ext] || file.type || "image/jpeg",
      data: Buffer.from(await file.arrayBuffer()),
    });

    // 6. Update profile avatarUrl
    const avatarUrl = `/api/upload/profile/${stored.id}`;
    await updateProfileData({ avatarUrl });

    return NextResponse.json({
      success: true,
      message: "Profile photo uploaded successfully!",
      url: avatarUrl,
    });
  } catch (err: unknown) {
    console.error("POST /api/upload/profile error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to upload profile image" },
      { status: 500 }
    );
  }
}
