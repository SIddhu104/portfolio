import { connectDB, hasDB } from "@/lib/db";
import { Asset } from "@/lib/models";
export async function GET(_: Request, { params }: { params: { id: string } }) {
  if (!hasDB() || !/^[a-f0-9]{24}$/.test(params.id)) return new Response("Not found", { status: 404 });
  await connectDB();
  const d = await Asset.findById(params.id);
  if (!d) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(d.data), { headers: { "Content-Type": d.mime, "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" } });
}
