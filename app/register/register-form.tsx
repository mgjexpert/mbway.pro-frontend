"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function RegisterForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError(""); setSuccess("");
    const form = new FormData(event.currentTarget);
    const countries = String(form.get("countries") ?? "").split(",").map((v) => v.trim()).filter(Boolean);
    const payload = {
      display_name: form.get("display_name"),
      email: form.get("email"),
      password: form.get("password"),
      company_name: form.get("company_name"),
      business_type: form.get("business_type"),
      monthly_volume_band: form.get("monthly_volume_band"),
      whatsapp: form.get("whatsapp"),
      telegram: form.get("telegram"),
      operating_countries: countries,
    };
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result?.error?.message ?? "Não foi possível criar a conta.");
      if (result?.data?.session) router.push("/dashboard");
      else setSuccess("Conta criada. Enviámos um email de confirmação. Confirma o teu endereço para entrares no painel DEMO.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocorreu um erro. Tenta novamente.");
    } finally { setBusy(false); }
  }

  return <form onSubmit={submit}>
    <div className="field"><label htmlFor="display_name">Nome completo</label><input id="display_name" name="display_name" autoComplete="name" required minLength={2} placeholder="O teu nome" /></div>
    <div className="field"><label htmlFor="email">Email profissional</label><input id="email" name="email" type="email" autoComplete="email" required placeholder="nome@empresa.com" /></div>
    <div className="field"><label htmlFor="password">Palavra-passe</label><input id="password" name="password" type="password" autoComplete="new-password" required minLength={10} placeholder="Mínimo 10 caracteres" /></div>
    <div className="form-grid">
      <div className="field"><label htmlFor="company_name">Empresa (opcional)</label><input id="company_name" name="company_name" autoComplete="organization" placeholder="Nome da empresa" /></div>
      <div className="field"><label htmlFor="business_type">Tipo de negócio</label><select id="business_type" name="business_type" defaultValue=""><option value="">Selecionar</option><option value="E-commerce">E-commerce</option><option value="Serviços">Serviços</option><option value="Educação">Educação</option><option value="Tecnologia">Tecnologia</option><option value="Outro">Outro</option></select></div>
    </div>
    <div className="field"><label htmlFor="monthly_volume_band">Volume mensal estimado</label><select id="monthly_volume_band" name="monthly_volume_band" defaultValue=""><option value="">Selecionar intervalo</option><option value="Até €5.000">Até €5.000</option><option value="€5.000–€25.000">€5.000–€25.000</option><option value="€25.000–€100.000">€25.000–€100.000</option><option value="€100.000–€500.000">€100.000–€500.000</option><option value="Mais de €500.000">Mais de €500.000</option></select></div>
    <div className="form-grid">
      <div className="field"><label htmlFor="whatsapp">WhatsApp</label><input id="whatsapp" name="whatsapp" placeholder="+351 ..." /></div>
      <div className="field"><label htmlFor="telegram">Telegram</label><input id="telegram" name="telegram" placeholder="@utilizador" /></div>
    </div>
    <div className="field"><label htmlFor="countries">Países de operação</label><input id="countries" name="countries" placeholder="Portugal, Brasil, Espanha" /></div>
    <p className="muted" style={{fontSize:12}}>É necessário indicar um contacto WhatsApp ou Telegram.</p>
    {error && <div className="form-error" role="alert">{error}</div>}
    {success && <div className="form-success" role="status">{success}</div>}
    <button className="btn btn-primary full" disabled={busy}>{busy ? "A criar conta..." : "Criar conta e aceder à DEMO"}</button>
    <div className="form-foot">Já tens conta? <Link href="/login">Entrar</Link></div>
  </form>;
}
