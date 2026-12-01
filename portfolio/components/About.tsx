"use client";
import { motion } from "framer-motion";
import type { Content } from "@/lib/schema";

export default function About({ c }: { c: Content }) {
  const cats = Array.from(new Set(c.skills.map((s) => s.category)));
  const row = c.skills.map((s) => s.name);
  return (
    <section id="about" className="px-6 py-28 md:px-16">
      <div className="grid gap-14 md:grid-cols-[1.1fr_1fr]">
        <div>
          <h2 className="font-serif text-5xl italic text-coral md:text-6xl">About me</h2>
          <p className="mt-6 max-w-lg leading-relaxed text-muted">{c.about}</p>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
            {c.stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-white/70 p-4"><dt className="text-3xl font-medium">{s.value}</dt><dd className="mt-1 text-xs text-muted">{s.label}</dd></div>
            ))}
          </dl>
        </div>
        <div>
          <h3 className="mb-6 text-sm text-muted">Education</h3>
          <div className="relative space-y-8 pl-6">
            <motion.div aria-hidden initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} className="absolute bottom-1 left-0 top-1 w-px origin-top bg-ink/20" />
            {c.education.map((e, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative">
                <span className="absolute -left-[1.72rem] top-1.5 h-2 w-2 rounded-full bg-coral" />
                <p className="font-medium">{e.degree}</p>
                <p className="text-sm text-muted">{e.school}, {e.years}{e.grade && ` · ${e.grade}`}</p>
                {e.description && <p className="mt-1 text-sm text-muted">{e.description}</p>}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {row.length > 0 && (
        <div className="mt-20 overflow-hidden" aria-hidden>
          {[false, true].map((rev) => (
            <div key={String(rev)} className={`marquee ${rev ? "rev" : ""} flex w-max gap-10 py-2 font-serif text-4xl italic text-ink/70`}>
              {[...row, ...row, ...row, ...row].map((n, i) => <span key={i}>{n} <span className="text-coral">✦</span></span>)}
            </div>
          ))}
        </div>
      )}

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {cats.map((cat) => (
          <div key={cat} className="rounded-3xl bg-white/70 p-6">
            <h3 className="mb-4 text-sm text-muted">{cat}</h3>
            {c.skills.filter((s) => s.category === cat).map((s) => (
              <div key={s.name} className="mb-3">
                <div className="mb-1 flex justify-between text-sm"><span>{s.name}</span><span className="text-muted">{s.level}%</span></div>
                <div className="h-1.5 rounded-full bg-ink/10"><motion.div initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} className="h-full rounded-full bg-coral" /></div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
