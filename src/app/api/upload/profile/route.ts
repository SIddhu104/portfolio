import { NextRequest, NextResponse } from "next/server";
import { getAdminFromRequest } from "@/lib/auth";
import { updateProfileData } from "@/lib/data-service";
import path from "path";
import fs from "fs/promises";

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

    // 5. Convert file to buffer and write to public/profile-avatar.jpg
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const publicDir = path.join(process.cwd(), "public");
    // Keep original extension
    const saveExt = ext || ".jpg";
    const fileName = `profile-avatar${saveExt}`;
    const filePath = path.join(publicDir, fileName);

    await fs.mkdir(publicDir, { recursive: true });
    await fs.writeFile(filePath, buffer);

    // 6. Update profile avatarUrl with timestamp cache buster
    const avatarUrl = `/${fileName}?v=${Date.now()}`;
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
