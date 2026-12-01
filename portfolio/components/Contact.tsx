"use client";
import { useState } from "react";
import type { Content } from "@/lib/schema";

export default function Contact({ c }: { c: Content }) {
  const [st, setSt] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setSt("sending");
    const f = e.currentTarget; const d = Object.fromEntries(new FormData(f));
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) }).catch(() => null);
    if (r?.ok) { setSt("ok"); f.reset(); } else { setSt("err"); setErr((await r?.json().catch(() => ({})))?.error ?? "Could not send. Please email me instead."); }
  }
  const soc = Object.entries(c.socials).filter(([, v]) => v);
  return (
    <section id="contact" className="px-6 pt-28 md:px-16">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-5xl italic text-coral md:text-6xl">Let’s talk</h2>
          <div className="mt-6 space-y-1 text-muted">
            <p><a className="underline" href={`mailto:${c.email}`}>{c.email}</a></p>
            {c.phone && <p>{c.phone}</p>}{c.location && <p>{c.location}</p>}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">{soc.map(([k, v]) => <a key={k} href={v} target="_blank" rel="noopener noreferrer" className="btn-o capitalize">{k}</a>)}</div>
          {c.resume && <a href={c.resume} download className="btn mt-6">Download resume ↓</a>}
        </div>
        <form onSubmit={submit} className="space-y-3 rounded-3xl bg-white/70 p-6">
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <div className="grid gap-3 sm:grid-cols-2"><input name="name" required placeholder="Your name" className="input" /><input name="email" type="email" required placeholder="Email" className="input" /></div>
          <input name="subject" placeholder="Subject" className="input" />
          <textarea name="message" required minLength={5} rows={5} placeholder="Tell me about your project" className="input" />
          <button disabled={st === "sending"} className="btn disabled:opacity-50">{st === "sending" ? "Sending…" : "Send message"}</button>
          <p role="status" className="text-sm">{st === "ok" && "Message sent. I’ll reply soon."}{st === "err" && <span className="text-red-600">{err}</span>}</p>
        </form>
      </div>
      <footer className="mt-24 overflow-hidden border-t border-ink/10 pt-6">
        <p className="whitespace-nowrap text-center text-[15vw] font-medium leading-[0.9] tracking-tight text-ink/90">{c.name}</p>
        <div className="flex justify-between py-6 text-xs text-muted"><span>© {new Date().getFullYear()} {c.name}</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </section>
  );
}
