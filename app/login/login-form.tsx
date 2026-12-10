"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function LoginForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result?.error?.message ?? "Não foi possível iniciar sessão.");
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocorreu um erro. Tenta novamente.");
    } finally { setBusy(false); }
  }

  return <form onSubmit={submit}>
    <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" required placeholder="nome@empresa.com" /></div>
    <div className="field"><label htmlFor="password">Palavra-passe</label><input id="password" name="password" type="password" autoComplete="current-password" required /></div>
    {error && <div className="form-error" role="alert">{error}</div>}
    <button className="btn btn-primary full" disabled={busy}>{busy ? "A entrar..." : "Entrar"}</button>
    <div className="form-foot">Ainda não tens conta? <Link href="/register">Criar conta</Link></div>
  </form>;
}
