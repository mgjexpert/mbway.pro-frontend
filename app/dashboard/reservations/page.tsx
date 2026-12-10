"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Plan = { code: string; name: string; original_price_eur: number | string; current_price_eur: number | string; discount_percent: number | string; campaign_identifier?: string | null };
type ApiResult = { data?: { plans?: Plan[] } ; error?: { message?: string } };
type CreatedReservation = { id: string; status: string; tier_code: string; quantity: number; original_price_eur: number; discount_eur: number; total_eur: number; payment_state: string };
type BankDetails = { method: string; beneficiary_name: string; iban: string; bic_swift: string; bank_name: string; country_code: string; currency: string; amount: number; reference: string; reservation_id: string };

export default function ReservationPage() {
  const [plans,setPlans] = useState<Plan[]>([]);
  const [tier,setTier] = useState("");
  const [quantity,setQuantity] = useState(1);
  const [loading,setLoading] = useState(true);
  const [saving,setSaving] = useState(false);
  const [error,setError] = useState("");
  const [reservation,setReservation] = useState<CreatedReservation|null>(null);\n  const [bankDetails,setBankDetails] = useState<BankDetails|null>(null);\n  const [bankError,setBankError] = useState("");
  useEffect(() => {
    fetch("/api/plans",{cache:"no-store"}).then(async r => {
      const data = await r.json() as ApiResult;
      if(!r.ok) throw new Error(data.error?.message ?? "Planos indisponíveis.");
      const items = data.data?.plans ?? [];
      setPlans(items); if(items[0]) setTier(items[0].code);
    }).catch(e => setError(e instanceof Error ? e.message : "Erro ao carregar planos.")).finally(()=>setLoading(false));
  },[]);
  const selected = useMemo(()=>plans.find(p=>p.code===tier),[plans,tier]);
  const total = selected ? Number(selected.current_price_eur)*quantity : 0;
  async function createReservation() {
    setSaving(true); setError(""); setReservation(null); setBankDetails(null); setBankError("");
    try {
      const response = await fetch("/api/reservations",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({tier_code:tier,quantity})});
      const result = await response.json();
      if(!response.ok) throw new Error(result.error?.message ?? "Não foi possível criar a reserva.");
      const created = result.data as CreatedReservation;
      setReservation(created);
      const bankResponse = await fetch("/api/reservations/bank-details",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({reservation_id:created.id})});
      const bankResult = await bankResponse.json();
      if(bankResponse.ok) setBankDetails(bankResult.data as BankDetails);
      else setBankError(bankResult.error?.message ?? "Dados bancários ainda indisponíveis.");
    } catch(e) { setError(e instanceof Error ? e.message : "Erro inesperado."); }
    finally { setSaving(false); }
  }
  return <main className="shell" style={{padding:"34px 0 80px"}}>
    <Link href="/dashboard" className="muted">← Voltar ao painel</Link>
    <div style={{maxWidth:680,margin:"36px auto",background:"white",border:"1px solid var(--line)",borderRadius:22,padding:30}}>
      <span className="eyebrow">Adesão MBWAY.PRO</span><h1 style={{fontSize:34,margin:"12px 0"}}>Escolhe o teu plano.</h1>
      <p className="muted" style={{lineHeight:1.6}}>Os preços são apresentados em EUR. A reserva não ativa a conta nem confirma pagamento. O método e as instruções de pagamento serão disponibilizados depois da configuração do checkout.</p>
      {loading && <p className="muted">A carregar planos…</p>}
      {!loading && <div className="field"><label htmlFor="tier">Plano</label><select id="tier" value={tier} onChange={e=>setTier(e.target.value)}>{plans.map(p=><option key={p.code} value={p.code}>{p.name} — €{Number(p.current_price_eur).toFixed(2)}</option>)}</select></div>}
      <div className="field"><label htmlFor="quantity">Quantidade</label><input id="quantity" type="number" min="1" max="20" value={quantity} onChange={e=>setQuantity(Math.max(1,Math.min(20,Number(e.target.value)||1)))}/></div>
      {selected && <div style={{background:"#f5f8f5",borderRadius:14,padding:18,margin:"20px 0"}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}><span className="muted">Preço por unidade</span><strong>€{Number(selected.current_price_eur).toFixed(2)}</strong></div>
        {Number(selected.discount_percent)>0 && <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}><span className="muted">Preço original</span><span style={{textDecoration:"line-through"}}>€{Number(selected.original_price_eur).toFixed(2)}</span></div>}
        <div style={{display:"flex",justifyContent:"space-between",fontSize:19,borderTop:"1px solid var(--line)",paddingTop:12}}><strong>Total da reserva</strong><strong>€{total.toFixed(2)}</strong></div>
      </div>}
      {error && <div className="form-error">{error}</div>}
      <button className="btn btn-primary full" disabled={loading||saving||!tier} onClick={createReservation}>{saving?"A criar reserva…":"Criar reserva"}</button>
      {reservation && <div className="form-success" style={{marginTop:20}}>
        <strong>Reserva criada — aguarda método de pagamento.</strong>
        <p>Referência: {reservation.id}</p><p>Total: €{Number(reservation.total_eur).toFixed(2)} · Estado: {reservation.status}</p>
        <p>Não foi cobrado qualquer valor. A conta continua em DEMO até confirmação do pagamento e revisão operacional.</p>
        {bankDetails && <div style={{background:"#f7f8fa",border:"1px solid var(--line)",borderRadius:12,padding:16,marginTop:16}}>
          <strong>Transferência bancária SEPA · EUR</strong>
          <p style={{margin:"10px 0 4px"}}>Beneficiário: <strong>{bankDetails.beneficiary_name}</strong></p>
          <p style={{margin:"4px 0"}}>IBAN: <strong>{bankDetails.iban}</strong></p>
          <p style={{margin:"4px 0"}}>BIC/SWIFT: <strong>{bankDetails.bic_swift}</strong></p>
          <p style={{margin:"4px 0"}}>Banco: {bankDetails.bank_name} · {bankDetails.country_code}</p>
          <p style={{margin:"4px 0"}}>Valor: <strong>{bankDetails.currency} {Number(bankDetails.amount).toFixed(2)}</strong></p>
          <p style={{margin:"4px 0"}}>Referência obrigatória: <strong>{bankDetails.reference}</strong></p>
          <p className="muted" style={{fontSize:12,marginTop:10}}>A reserva só será considerada paga depois de confirmarmos a entrada efetiva dos fundos.</p>
        </div>}
        {bankError && <p className="muted">{bankError}</p>}
      </div>}
    </div>
  </main>;
}
