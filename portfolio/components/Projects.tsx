"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Content } from "@/lib/schema";
type P = Content["projects"][number];

function Thumb({ p, className = "" }: { p: P; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return p.thumbnail ? <img src={p.thumbnail} alt={p.title} className={`h-full w-full object-cover ${className}`} /> : <div className={`h-full w-full bg-gradient-to-br from-blush to-coral/60 ${className}`} />;
}

export default function Projects({ c }: { c: Content }) {
  const cats = ["All", ...Array.from(new Set(c.projects.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<P | null>(null);
  const list = c.projects.filter((p) => cat === "All" || p.category === cat);
  return (
    <section id="projects" className="px-6 py-28 md:px-16">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-serif text-5xl italic text-coral md:text-6xl">Selected work</h2>
        <div className="flex gap-2" role="tablist">{cats.map((k) => (
          <button key={k} onClick={() => setCat(k)} className={`rounded-full px-4 py-1.5 text-sm transition ${cat === k ? "bg-ink text-bg" : "bg-white/70 text-muted hover:text-ink"}`}>{k}</button>))}</div>
      </div>
      <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.article layout key={p.id} initial={{ opacity: 0, y: 40, rotate: i % 2 ? 2 : -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, delay: i * 0.06 }} whileHover={{ y: -8 }} className="group cursor-pointer rounded-3xl bg-white/70 p-3" onClick={() => setOpen(p)}
              tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setOpen(p)} role="button" aria-label={`Open ${p.title}`}>
              <motion.div layoutId={`thumb-${p.id}`} className="aspect-[4/3] overflow-hidden rounded-2xl"><Thumb p={p} className="transition duration-700 group-hover:scale-105" /></motion.div>
              <div className="flex items-center justify-between px-2 pb-2 pt-4">
                <div><h3 className="font-medium">{p.title}</h3><p className="text-xs text-muted">{p.category} · {p.year}</p></div>
                {p.liveUrl && <span className="rounded-full bg-ink px-3 py-1 text-xs text-bg">Live ↗</span>}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-ink/40 p-4 backdrop-blur-sm" onClick={() => setOpen(null)}>
            <div role="dialog" aria-modal="true" aria-label={open.title} onClick={(e) => e.stopPropagation()} className="w-full max-w-3xl rounded-3xl bg-bg p-4 md:p-6">
              <motion.div layoutId={`thumb-${open.id}`} className="aspect-video overflow-hidden rounded-2xl"><Thumb p={open} /></motion.div>
              <div className="px-2 pt-6">
                <div className="flex items-start justify-between gap-4"><h3 className="text-2xl font-medium">{open.title}</h3><button onClick={() => setOpen(null)} className="btn-o !px-3 !py-1" aria-label="Close">✕</button></div>
                <p className="mt-1 text-sm text-muted">{open.role} · {open.category} · {open.year}</p>
                <p className="mt-4 leading-relaxed text-muted">{open.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">{open.tools.map((t) => <span key={t} className="rounded-full bg-blush/40 px-3 py-1 text-xs">{t}</span>)}</div>
                <div className="mt-6 flex flex-wrap gap-3">
                  {open.liveUrl && <a href={open.liveUrl} target="_blank" rel="noopener noreferrer" className="btn">Visit live site ↗</a>}
                  {open.githubUrl && <a href={open.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-o">View code</a>}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
