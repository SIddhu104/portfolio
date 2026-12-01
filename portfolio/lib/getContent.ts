import { connectDB, hasDB } from "./db";
import { Site } from "./models";
import { contentSchema, type Content } from "./schema";
import { defaults } from "@/data/content";

export async function getContent(): Promise<Content> {
  if (!hasDB()) return defaults;
  try {
    await connectDB();
    const doc = await Site.findOne({ key: "site" }).lean<{ data?: unknown }>();
    const r = contentSchema.safeParse(doc?.data);
    return r.success ? r.data : defaults;
  } catch { return defaults; }
}
