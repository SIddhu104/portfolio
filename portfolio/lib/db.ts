import mongoose from "mongoose";
const g = globalThis as unknown as { _m?: { p?: Promise<typeof mongoose> } };
const cache = (g._m ??= {});
export const hasDB = () => Boolean(process.env.MONGODB_URI);
export async function connectDB() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is not set");
  cache.p ??= mongoose.connect(process.env.MONGODB_URI);
  return cache.p;
}
