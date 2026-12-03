"use client";

import { useState } from "react";

export default function LoginPage() {
  const [password, setPassword] = useState("");
  const [errore, setErrore] = useState("");
  const [attesa, setAttesa] = useState(false);

  async function entra(e: React.FormEvent) {
    e.preventDefault();
    setAttesa(true);
    setErrore("");
    try {
      const r = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.ok) {
        window.location.href = "/";
        return;
      }
      setErrore(d.error || "Accesso non riuscito");
    } catch {
      setErrore("Collegamento non riuscito");
    }
    setAttesa(false);
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <form onSubmit={entra} className="w-full max-w-sm bg-white rounded-2xl shadow p-6 space-y-4">
        <h1 className="text-xl font-bold text-slate-900">Backuply</h1>
        <p className="text-sm text-slate-500">Inserisci la password di accesso.</p>
        <input
          type="password"
          autoFocus
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-slate-300 rounded-xl px-3 py-2"
          placeholder="Password"
        />
        {errore && <p className="text-sm text-rose-700 bg-rose-50 rounded-lg px-3 py-2">{errore}</p>}
        <button disabled={attesa || !password} className="w-full rounded-xl bg-slate-900 text-white font-bold py-2.5 disabled:opacity-60">
          Entra
        </button>
      </form>
    </main>
  );
}
