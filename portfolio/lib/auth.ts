import crypto from "crypto";
import { cookies } from "next/headers";
export const COOKIE = "admin_session";
export const adminConfigured = () => (process.env.ADMIN_SECRET ?? "").length >= 16 && Boolean(process.env.MONGODB_URI);
const mac = (p: string) => crypto.createHmac("sha256", process.env.ADMIN_SECRET ?? "").update(p).digest("hex");
export const sign = (exp: number) => `${exp}.${mac(String(exp))}`;
function verify(t?: string) {
  if (!t || !adminConfigured()) return false;
  const [p, h] = t.split(".");
  if (!p || !h) return false;
  const a = Buffer.from(h), b = Buffer.from(mac(p));
  return a.length === b.length && crypto.timingSafeEqual(a, b) && Number(p) > Date.now();
}
export const isAdmin = () => verify(cookies().get(COOKIE)?.value);
