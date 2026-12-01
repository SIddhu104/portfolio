"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { Content } from "@/lib/schema";

async function shrink(f: File): Promise<Blob> {
  if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return f;
  try {
    const b = await createImageBitmap(f); const k = Math.min(1, 1800 / Math.max(b.width, b.height));
    const cv = document.createElement("canvas"); cv.width = Math.round(b.width * k); cv.height = Math.round(b.height * k);
    cv.getContext("2d")!.drawImage(b, 0, 0, cv.width, cv.height);
    return await new Promise<Blob>((r) => cv.toBlob((x) => r(x ?? f), "image/webp", 0.88));
  } catch { return f; }
}
async function upload(f: File) {
  const b = await shrink(f); const fd = new FormData(); fd.append("file", new File([b], f.name, { type: b.type }));
  const r = await fetch("/api/admin/upload", { method: "POST", body: fd }); const j = await r.json();
  if (!r.ok) throw new Error(j.error ?? "Upload failed"); return j.url as string;
}

export function Login() {
  const r = useRouter(); const [email, setEmail] = useState(""); const [pw, setPw] = useState(""); const [err, setErr] = useState("");
  return (
    <main className="grid min-h-screen place-items-center p-6">
      <form className="w-full max-w-sm space-y-3 rounded-3xl bg-white p-8 shadow-xl" onSubmit={async (e) => {
        e.preventDefault(); setErr("");
        const x = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password: pw }) });
        if (x.ok) r.refresh(); else setErr((await x.json()).error);
      }}>
        <h1 className="font-serif text-4xl italic text-coral">Admin</h1>
        <input type="email" autoFocus autoComplete="username" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
        <input type="password" autoComplete="current-password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} className="input" />
        {err && <p className="text-sm text-red-600">{err}</p>}
        <button className="btn w-full justify-center">Sign in</button>
        <p className="text-center text-sm text-muted"><Link className="underline" href="/admin/setup">Create the first admin account</Link></p>
      </form>
    </main>
  );
}

const L = ({ t, children }: { t: string; children: React.ReactNode }) => <label className="block"><span className="mb-1 block text-xs text-muted">{t}</span>{children}</label>;

function Up({ label, value, onChange, accept = "image/*" }: { label: string; value: string; onChange: (v: string) => void; accept?: string }) {
  const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const img = accept.startsWith("image");
  return (
    <div>
      <span className="mb-1 block text-xs text-muted">{label}</span>
      <div className="flex flex-wrap items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {value && img && <img src={value} alt="" className="h-14 w-14 rounded-lg border object-cover" />}
        {value && !img && <a href={value} target="_blank" className="text-sm underline">Current file</a>}
        <input type="file" accept={accept} className="text-sm" onChange={async (e) => {
          const f = e.target.files?.[0]; if (!f) return; setBusy(true); setErr("");
          try { onChange(await upload(f)); } catch (x) { setErr((x as Error).message); } setBusy(false);
        }} />
        {busy && <span className="text-xs">Uploading…</span>}{value && <button type="button" className="text-xs text-red-600" onClick={() => onChange("")}>Remove</button>}
      </div>
      {err && <p className="text-xs text-red-600">{err}</p>}
    </div>
  );
}

function List<T>({ items, set, blank, label, children }: { items: T[]; set: (v: T[]) => void; blank: () => T; label: string; children: (it: T, up: (p: Partial<T>) => void) => React.ReactNode }) {
  return (
    <div className="space-y-4">
      {items.map((it, i) => (
        <div key={i} className="space-y-3 rounded-2xl border border-ink/10 bg-white p-4">
          {children(it, (p) => set(items.map((x, j) => (j === i ? { ...x, ...p } : x))))}
          <button type="button" className="text-sm text-red-600" onClick={() => set(items.filter((_, j) => j !== i))}>Remove</button>
        </div>
      ))}
      <button type="button" className="btn-o" onClick={() => set([...items, blank()])}>+ Add {label}</button>
    </div>
  );
}

const TABS = ["Profile", "Contact", "Education", "Skills", "Projects", "Messages"];
export function Editor({ initial }: { initial: Content }) {
  const r = useRouter(); const [c, setC] = useState(initial); const [tab, setTab] = useState("Profile"); const [msg, setMsg] = useState("");
  const [inbox, setInbox] = useState<{ _id: string; name: string; email: string; subject: string; message: string; createdAt: string }[]>([]);
  const set = <K extends keyof Content>(k: K, v: Content[K]) => setC((p) => ({ ...p, [k]: v }));
  useEffect(() => { if (tab === "Messages") fetch("/api/admin/messages").then((x) => x.json()).then((j) => setInbox(j.messages ?? [])); }, [tab]);
  async function save() {
    setMsg("Saving…");
    const x = await fetch("/api/admin/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(c) });
    setMsg(x.ok ? "Saved. Your site is updated." : `Error: ${(await x.json()).error}`);
  }
  const T = (k: keyof Content, t: string, area = false) => (
    <L t={t}>{area ? <textarea rows={4} className="input" value={c[k] as string} onChange={(e) => set(k, e.target.value as never)} />
      : <input className="input" value={c[k] as string} onChange={(e) => set(k, e.target.value as never)} />}</L>);
  return (
    <main className="mx-auto max-w-3xl p-6 pb-32">
      <header className="mb-6 flex items-center justify-between"><h1 className="font-serif text-4xl italic text-coral">Admin</h1>
        <div className="flex gap-2"><a href="/" target="_blank" className="btn-o">View site</a>
          <button className="btn-o" onClick={async () => { await fetch("/api/admin/logout", { method: "POST" }); r.refresh(); }}>Sign out</button></div></header>
      <div className="mb-6 flex flex-wrap gap-2">{TABS.map((t) => <button key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-1.5 text-sm ${tab === t ? "bg-ink text-bg" : "bg-white"}`}>{t}</button>)}</div>
      <div className="space-y-4">
        {tab === "Profile" && <>
          <div className="grid gap-3 sm:grid-cols-3">{T("name", "Full name")}{T("initials", "Logo letter(s)")}{T("role", "Role")}</div>
          {T("headlineStart", "Headline (plain part)")}{T("headlineAccent", "Headline (italic accent)")}{T("intro", "Intro under headline", true)}{T("availability", "Availability badge")}{T("about", "About me", true)}
          <Up label="Your photo (portrait, ideally with a plain or removed background)" value={c.photo} onChange={(v) => set("photo", v)} />
          <Up label="Resume (PDF)" accept="application/pdf" value={c.resume} onChange={(v) => set("resume", v)} />
          <p className="text-xs text-muted">Stats</p>
          <List items={c.stats} set={(v) => set("stats", v)} blank={() => ({ label: "", value: "" })} label="stat">{(s, up) => <div className="grid grid-cols-2 gap-3"><L t="Value"><input className="input" value={s.value} onChange={(e) => up({ value: e.target.value })} /></L><L t="Label"><input className="input" value={s.label} onChange={(e) => up({ label: e.target.value })} /></L></div>}</List>
        </>}
        {tab === "Contact" && <>
          {T("email", "Email")}{T("phone", "Phone")}{T("location", "Location")}
          {(["linkedin", "github", "behance", "instagram"] as const).map((k) => <L key={k} t={`${k} URL`}><input className="input" value={c.socials[k]} onChange={(e) => set("socials", { ...c.socials, [k]: e.target.value })} /></L>)}
        </>}
        {tab === "Education" && <List items={c.education} set={(v) => set("education", v)} blank={() => ({ school: "", degree: "", years: "", grade: "", description: "" })} label="education">{(e, up) => <>
          <L t="School"><input className="input" value={e.school} onChange={(x) => up({ school: x.target.value })} /></L><L t="Degree"><input className="input" value={e.degree} onChange={(x) => up({ degree: x.target.value })} /></L>
          <div className="grid grid-cols-2 gap-3"><L t="Years"><input className="input" value={e.years} onChange={(x) => up({ years: x.target.value })} /></L><L t="Grade"><input className="input" value={e.grade} onChange={(x) => up({ grade: x.target.value })} /></L></div>
          <L t="Description"><textarea className="input" value={e.description} onChange={(x) => up({ description: x.target.value })} /></L></>}</List>}
        {tab === "Skills" && <List items={c.skills} set={(v) => set("skills", v)} blank={() => ({ name: "", level: 70, category: "Frontend" })} label="skill">{(s, up) => <div className="grid grid-cols-3 gap-3">
          <L t="Skill"><input className="input" value={s.name} onChange={(x) => up({ name: x.target.value })} /></L>
          <L t="Level (0-100)"><input type="number" min={0} max={100} className="input" value={s.level} onChange={(x) => up({ level: Number(x.target.value) })} /></L>
          <L t="Group (Frontend, Backend, Database...)"><input className="input" value={s.category} onChange={(x) => up({ category: x.target.value })} /></L></div>}</List>}
        {tab === "Projects" && <List items={c.projects} set={(v) => set("projects", v)} blank={() => ({ id: Math.random().toString(36).slice(2, 10), title: "", category: "MERN", year: new Date().getFullYear(), thumbnail: "", description: "", role: "", tools: [], liveUrl: "", githubUrl: "" })} label="project">{(p, up) => <>
          <Up label="Thumbnail" value={p.thumbnail} onChange={(v) => up({ thumbnail: v })} />
          <div className="grid gap-3 sm:grid-cols-3"><L t="Title"><input className="input" value={p.title} onChange={(x) => up({ title: x.target.value })} /></L><L t="Category (MERN, Next.js...)"><input className="input" value={p.category} onChange={(x) => up({ category: x.target.value })} /></L><L t="Year"><input type="number" className="input" value={p.year} onChange={(x) => up({ year: Number(x.target.value) })} /></L></div>
          <L t="Description"><textarea className="input" rows={3} value={p.description} onChange={(x) => up({ description: x.target.value })} /></L>
          <div className="grid gap-3 sm:grid-cols-2"><L t="Your role"><input className="input" value={p.role} onChange={(x) => up({ role: x.target.value })} /></L><L t="Tools (comma separated)"><input className="input" value={p.tools.join(", ")} onChange={(x) => up({ tools: x.target.value.split(",").map((t) => t.trim()).filter(Boolean) })} /></L></div>
          <L t="Deployed link (https://...)"><input className="input" value={p.liveUrl} onChange={(x) => up({ liveUrl: x.target.value })} /></L>
          <L t="GitHub link"><input className="input" value={p.githubUrl} onChange={(x) => up({ githubUrl: x.target.value })} /></L></>}</List>}
        {tab === "Messages" && (inbox.length ? inbox.map((m) => <div key={m._id} className="rounded-2xl bg-white p-4 text-sm"><p className="font-medium">{m.name} · <a className="underline" href={`mailto:${m.email}`}>{m.email}</a></p><p className="text-xs text-muted">{m.subject} · {new Date(m.createdAt).toLocaleString()}</p><p className="mt-2 whitespace-pre-wrap">{m.message}</p></div>) : <p className="text-muted">No messages yet.</p>)}
      </div>
      {tab !== "Messages" && <div className="fixed inset-x-0 bottom-0 flex items-center justify-center gap-4 border-t border-ink/10 bg-bg/90 p-4 backdrop-blur"><button className="btn" onClick={save}>Save changes</button><span className="text-sm" role="status">{msg}</span></div>}
    </main>
  );
}
