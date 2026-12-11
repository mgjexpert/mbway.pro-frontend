"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface MerchantProfile {
  display_name?: string;
  company_name?: string | null;
  status?: string;
  is_demo?: boolean;
  tier_code?: string | null;
  processing_enabled?: boolean;
}
interface MeResponse {
  data?: { user?: { email?: string }; merchant?: MerchantProfile; access?: string };
  error?: { message?: string };
}

export default function DashboardPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<MeResponse["data"] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/me", { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json() as MeResponse;
        if (response.status === 401) { router.replace("/login"); return; }
        if (!response.ok) throw new Error(result.error?.message ?? "Não foi possível carregar a conta.");
        if (active) setProfile(result.data ?? null);
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : "Erro ao carregar a conta.");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [router]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login");
  }

  if (loading) return <main className="shell" style={{padding:"80px 0"}}><p className="muted">A carregar o teu espaço...</p></main>;
  if (error) return <main className="shell" style={{padding:"80px 0"}}><div className="form-error">{error}</div><button className="btn btn-light" onClick={() => router.refresh()}>Tentar novamente</button></main>;

  const merchant = profile?.merchant;
  const demo = merchant?.is_demo === true || merchant?.status === "DEMO";

  return <main className="dashboard-layout">
    <aside className="sidebar">
      <Link className="brand" href="/"><span className="brand-mark">m</span> MBWAY.PRO</Link>
      <div className="side-link active">◫ &nbsp; Visão geral</div>
      <Link className="side-link" href="/dashboard/payments">↗ &nbsp; Transações</Link>
      <Link className="side-link" href="/dashboard/providers">⌘ &nbsp; Providers</Link>
      <Link className="side-link" href="/dashboard/api-keys">⚿ &nbsp; Chaves API</Link>
      <Link className="side-link" href="/dashboard/reservations">▤ &nbsp; Reservas e planos</Link>
      <div className="side-link">⌘ &nbsp; Integração API</div>
      <Link className="side-link" href="/admin">⚙ &nbsp; Administração</Link>
      <div className="sidebar-bottom">{demo ? "A tua conta está em modo DEMO. Os dados operacionais são ilustrativos." : "Licença permanente. Configura os teus providers para começares a processar."}</div>
    </aside>
    <section className="dash-main">
      <header className="dash-top">
        <div><div className="muted" style={{fontSize:13,marginBottom:5}}>Área de comerciante</div><h1>Olá, {merchant?.display_name ?? "bem-vindo"}.</h1><div className="muted" style={{fontSize:13}}>{profile?.user?.email}</div></div>
        <div style={{display:"flex",alignItems:"center",gap:12}}>{demo && <span className="demo-pill">● DEMO</span>}<button className="btn btn-light" onClick={logout}>Sair</button></div>
      </header>

      <div className="demo-banner"><span><strong>{demo ? "Modo DEMO ativo." : "Licença comercial ativa."}</strong> {demo ? "Os dados abaixo são ilustrativos. Compra um plano para ativar a tua conta." : "A licença está ativa e a autorização de processamento foi concedida. A disponibilidade depende de um provider ligado."}</span><span>{demo ? "DEMO" : "ACTIVE"}</span></div>

      <div className="kpi-grid">
        <article className="kpi"><span>Estado da conta</span><strong style={{fontSize:21,color:demo?"#9a6a1c":"#176b50"}}>{demo?"DEMO":"Ativa"}</strong><small className="muted">{merchant?.status}</small></article>
        <article className="kpi"><span>Plano contratado</span><strong style={{fontSize:21}}>{merchant?.tier_code||"—"}</strong><small className="muted">{demo?"Ainda não adquirido":"Licença permanente"}</small></article>
        <article className="kpi"><span>Permissão de processamento</span><strong style={{fontSize:21}}>{merchant?.processing_enabled?"Autorizado":"Não ativo"}</strong><small className="muted">Após confirmação da licença</small></article>
        <article className="kpi"><span>Providers</span><strong style={{fontSize:21}}>Configurar</strong><small className="muted">Stripe disponível no MVP</small></article>
      </div>

      <div className="dash-panel">
        <h2>Próximo passo</h2>
        <p className="muted" style={{lineHeight:1.65}}>{demo ? "Escolhe um plano e conclui a compra única por PIX. Após a confirmação financeira, a licença e a autorização de processamento são ativadas automaticamente." : "A tua licença está ativa. Liga uma conta Stripe para começar a aceitar pagamentos através da API MBWAY.PRO."}</p>
        <span className="demo-pill">{demo?"Compra única · Acesso permanente":"Licença ativa"}</span>
        <div style={{marginTop:18,display:"flex",gap:10,flexWrap:"wrap"}}>
          {demo?<Link className="btn btn-primary" href="/dashboard/reservations">Comprar licença ↗</Link>:<Link className="btn btn-primary" href="/dashboard/providers">Configurar provider ↗</Link>}
          <Link className="btn btn-light" href="/dashboard/providers">Providers</Link>
        </div>
      </div>
      <div className="dash-panel">
        <h2>Atividade recente</h2>
        {demo?<p className="muted" style={{fontSize:13}}>Os movimentos de demonstração não representam transações reais.</p>:<p className="muted" style={{fontSize:13}}>As transações reais serão apresentadas aqui depois de ligares um provider e iniciares a primeira operação.</p>}
      </div>    </section>
  </main>;
}
