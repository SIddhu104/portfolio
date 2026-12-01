"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Content } from "@/lib/schema";

const ease = [0.22, 1, 0.36, 1] as const;
function Words({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return <span className={className}>{text.split(" ").map((w, i) => (
    <span key={i} className="inline-block overflow-hidden pb-[0.15em] align-bottom">
      <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, ease, delay: delay + i * 0.07 }}>{w}{"\u00A0"}</motion.span>
    </span>))}</span>;
}

export default function Hero({ c }: { c: Content }) {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 18 }), sy = useSpring(my, { stiffness: 70, damping: 18 });
  const ry = useTransform(sx, [-1, 1], [-7, 7]), rx = useTransform(sy, [-1, 1], [4, -4]);
  const n = c.headlineStart.split(" ").length;
  return (
    <section id="top" className="relative min-h-screen overflow-hidden"
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set(((e.clientX - r.left) / r.width) * 2 - 1); my.set(((e.clientY - r.top) / r.height) * 2 - 1); }}>
      {/* drifting peach glow */}
      <motion.div aria-hidden className="absolute bottom-[-10%] right-[2%] h-[70vmin] w-[70vmin] rounded-full bg-blush/70 blur-[90px]"
        animate={{ x: [0, 30, -10, 0], y: [0, -25, 15, 0], scale: [1, 1.08, 0.97, 1] }} transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }} />

      {/* portrait: fades into the background, tilts with the cursor */}
      <div className="absolute bottom-0 right-0 h-[62vh] w-[min(100vw,560px)] opacity-50 md:h-[86vh] md:w-[min(55vw,700px)] md:opacity-100" style={{ perspective: 1000 }}>
        <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease, delay: 0.3 }} style={{ rotateY: ry, rotateX: rx }} className="h-full w-full">
          {c.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={c.photo} alt={c.name} className="h-full w-full object-contain object-bottom"
              style={{ WebkitMaskImage: "linear-gradient(to bottom, #000 68%, transparent 100%)", maskImage: "linear-gradient(to bottom, #000 68%, transparent 100%)" }} />
          ) : <div className="grid h-full place-items-center font-serif text-[22vw] text-coral/40">{c.initials}</div>}
        </motion.div>
      </div>

      <div className="relative z-10 flex min-h-screen max-w-[46rem] flex-col justify-center px-6 pb-16 pt-32 md:px-16">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="mb-8 inline-flex w-fit items-center gap-2 rounded-full bg-blush/40 px-4 py-1.5 text-xs text-muted">
          <motion.span animate={{ rotate: 360 }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }} className="text-coral">✦</motion.span>{c.availability}
        </motion.p>
        <h1 className="text-[clamp(2.6rem,6.2vw,4.6rem)] font-medium leading-[1.05] tracking-tight">
          <Words text={c.headlineStart} delay={0.5} />
          <br /><Words text={c.headlineAccent} delay={0.5 + n * 0.07} className="font-serif font-normal italic text-coral" />
        </h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="mt-6 max-w-md text-sm leading-relaxed text-muted">{c.intro}</motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }} className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn">View my work <span aria-hidden>↗</span></a>
          <a href="#contact" className="btn-o">Let’s talk <span aria-hidden>💬</span></a>
        </motion.div>
      </div>
    </section>
  );
}
