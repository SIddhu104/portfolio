import type { Metadata } from "next";
import { Setup } from "./SetupClient";

export const metadata: Metadata = { title: "Set up admin", robots: { index: false, follow: false } };

export default function AdminSetup() {
  return <Setup />;
}
