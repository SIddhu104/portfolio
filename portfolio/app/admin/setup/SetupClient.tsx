"use client";

import Link from "next/link";
import { useState } from "react";

export function Setup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [setupKey, setSetupKey] = useState("");
  const [error, setError] = useState("");
  const [created, setCreated] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const response = await fetch("/api/admin/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, setupKey }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error ?? "Admin setup failed.");
        return;
      }
      setCreated(true);
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center p-6">
      <section className="w-full max-w-sm space-y-4 rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="font-serif text-4xl italic text-coral">Set up admin</h1>
        {created ? (
          <>
            <p className="text-sm text-muted">Admin account created. Sign in with your email and password.</p>
            <Link href="/admin" className="btn flex w-full justify-center">Go to sign in</Link>
          </>
        ) : (
          <form className="space-y-3" onSubmit={submit}>
            <p className="text-sm text-muted">Create the first admin account. Setup is disabled after the account is created.</p>
            <input
              type="email"
              required
              autoComplete="username"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
            />
            <input
              type="password"
              required
              minLength={10}
              autoComplete="new-password"
              placeholder="Password (at least 10 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input"
            />
            <input
              type="password"
              required
              autoComplete="off"
              placeholder="Setup key (ADMIN_SECRET)"
              value={setupKey}
              onChange={(e) => setSetupKey(e.target.value)}
              className="input"
            />
            {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
            <button className="btn w-full justify-center" disabled={busy}>
              {busy ? "Creating account…" : "Create admin account"}
            </button>
            <p className="text-center text-sm text-muted"><Link className="underline" href="/admin">Back to sign in</Link></p>
          </form>
        )}
      </section>
    </main>
  );
}
