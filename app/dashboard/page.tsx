"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface MerchantProfile {
  display_name?: string;
  company_name?: string | null;
  status?: string;
  is_demo?: boolean;
  tier_code?: string | null;\n  processing_enabled?: boolean;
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
      <Link className="side-link" href="/dashboard/payments">↗ &nbsp; Transações</Link>\n      <Link className="side-link" href="/dashboard/providers">⌘ &nbsp; Providers e API</Link>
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
        <article className="kpi"><span>Volume processado</span><strong>€ 12.480,00</strong><small className="muted">Dados simulados</small></article>
        <article className="kpi"><span>Transações</span><strong>184</strong><small className="muted">Dados simulados</small></article>
        <article className="kpi"><span>Em processamento</span><strong>€ 640,00</strong><small className="muted">Dados simulados</small></article>
        <article className="kpi"><span>Estado da conta</span><strong style={{fontSize:21,color:"#9a6a1c"}}>Demonstração</strong><small className="muted">Ainda não ativada</small></article>
      </div>

      <div className="dash-panel">
        <h2>Próximo passo</h2>
        <p className="muted" style={{lineHeight:1.65}}>Explora o painel e completa os dados da tua empresa. Quando estiveres preparado, poderás escolher um plano, efetuar a reserva e iniciar a revisão operacional.</p>
        <span className="demo-pill">Acesso de demonstração</span><div style={{marginTop:18}}><Link className="btn btn-primary" href="/dashboard/reservations">Escolher plano e criar reserva ↗</Link></div>
      </div>

      <div className="dash-panel">
        <h2>Atividade recente</h2>
        <p className="muted" style={{fontSize:13}}>Movimentos ilustrativos — não correspondem a pagamentos reais.</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr auto auto",gap:"14px 20px",padding:"16px 0",borderBottom:"1px solid #edf0ed",fontSize:13}}><span>Pagamento de demonstração #DEMO-1048</span><span className="muted">Concluído</span><strong>+ € 240,00</strong><span>Pagamento de demonstração #DEMO-1047</span><span className="muted">Pendente</span><strong>+ € 85,00</strong><span>Pagamento de demonstração #DEMO-1046</span><span className="muted">Concluído</span><strong>+ € 125,00</strong></div>
      </div>
    </section>
  </main>;
}
