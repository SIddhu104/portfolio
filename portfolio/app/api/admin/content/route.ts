import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { connectDB, hasDB } from "@/lib/db";
import { Site } from "@/lib/models";
import { contentSchema } from "@/lib/schema";
export async function PUT(req: Request) {
  if (!isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDB()) return NextResponse.json({ error: "MONGODB_URI is not set, so nothing can be saved." }, { status: 503 });
  const p = contentSchema.safeParse(await req.json().catch(() => null));
  if (!p.success) { const i = p.error.issues[0]; return NextResponse.json({ error: `${i.path.join(".")}: ${i.message}` }, { status: 400 }); }
  await connectDB();
  await Site.updateOne({ key: "site" }, { $set: { data: p.data } }, { upsert: true });
  revalidatePath("/");
  return NextResponse.json({ ok: true });
}
