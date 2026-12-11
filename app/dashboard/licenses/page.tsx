"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type License = { id: string; public_code: string; tier_code: string; status: string; is_perpetual: boolean; activated_at?: string | null };

export default function LicensesPage() {
  const [rows, setRows] = useState<License[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    fetch("/api/licenses/me", { cache: "no-store" })
      .then(async r => { const d = await r.json(); if (!r.ok) throw new Error(d.error?.message || "Não foi possível consultar as licenças."); if (active) setRows(Array.isArray(d.data) ? d.data : []); })
      .catch(e => { if (active) setError(e instanceof Error ? e.message : "Erro ao consultar licenças."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  return <main className="shell" style={{ padding: "34px 0 80px" }}>
    <Link href="/dashboard" className="muted">← Painel</Link>
    <div style={{maxWidth:900, margin:"34px auto"}}>
      <span className="eyebrow">Licenças MBWAY.PRO</span>
      <h1 style={{fontSize:34, margin:"10px 0"}}>As minhas licenças</h1>
      <p className="muted">Consulta as licenças registadas na tua conta. As contas virtuais e respetivas chaves serão disponibilizadas após validação da integração.</p>
      <Link className="btn btn-primary" href="/dashboard/reservations">Comprar licença</Link>
      {error && <div className="form-error" style={{marginTop:18}}>{error}</div>}
      {loading ? <p className="muted">A carregar…</p> : !error && rows.length === 0 ? <div className="dash-panel" style={{marginTop:18}}>Ainda não existem licenças registadas.</div> : rows.map(l => <div key={l.id} className="dash-panel" style={{marginTop:18}}>
        <div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}><strong>{l.tier_code}</strong><span className="demo-pill">{l.status}</span></div>
        <p>Referência da licença: {l.public_code}</p>
        <p className="muted">{l.is_perpetual ? "Acesso permanente" : "Validade sujeita às condições da licença"}</p>
      </div>)}
    </div>
  </main>;
}
