import type { Metadata } from "next";
import { isAdmin } from "@/lib/auth";
import { getContent } from "@/lib/getContent";
import { Editor, Login } from "./AdminClient";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export default async function Admin() {
  if (!isAdmin()) return <Login />;
  return <Editor initial={await getContent()} />;
}
