"use client";
import { motion } from "framer-motion";
import type { Content } from "@/lib/schema";
const links = [["Home", "#top"], ["About", "#about"], ["Work", "#projects"], ["Contact", "#contact"]];
export default function Nav({ c }: { c: Content }) {
  return (
    <motion.nav aria-label="Primary" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2, duration: 0.7 }}
      className="fixed left-1/2 top-5 z-50 flex -translate-x-1/2 items-center gap-2 rounded-2xl border border-ink/5 bg-white/60 p-2 text-sm backdrop-blur-xl">
      <a href="#top" aria-label="Home" className="grid h-8 w-8 place-items-center rounded-full bg-ink text-xs text-bg">{c.initials || c.name[0]}</a>
      {links.map(([l, h]) => <a key={h} href={h} className={`rounded-lg px-3 py-1.5 text-muted transition hover:text-ink ${l === "About" ? "hidden sm:block" : ""}`}>{l}</a>)}
    </motion.nav>
  );
}
