"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

type Reservation = {
 id:string; merchant_id:string; display_name:string; company_name?:string; email:string; whatsapp?:string; telegram?:string;
 tier_code:string; quantity:number; price_eur:number|string; original_price_eur:number|string; promotional_discount_eur:number|string;
 status:string; merchant_status:string; charge_currency:string; charge_amount:number|string; created_at:string; paid_at?:string|null;
};
type Api = { data?: Reservation[]; error?: { code?:string; message?:string } };
export default function AdminPage() {
 const [rows,setRows]=useState<Reservation[]>([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState("");
 const [busy,setBusy]=useState("");
 const [amounts,setAmounts]=useState<Record<string,string>>({});
 const [currencies,setCurrencies]=useState<Record<string,string>>({});
 const [methods,setMethods]=useState<Record<string,string>>({});
 const [reasons,setReasons]=useState<Record<string,string>>({});
 const load=useCallback(async()=>{
  setLoading(true);setError("");
  try { const r=await fetch("/api/admin/reservations",{cache:"no-store"}); const d=await r.json() as Api; if(!r.ok) throw new Error(d.error?.message??(r.status===403?"A tua conta não tem permissões administrativas.":"Não foi possível carregar a fila.")); setRows(d.data??[]); }
  catch(e){setError(e instanceof Error?e.message:"Erro ao carregar.");} finally{setLoading(false);}
 },[]);
 useEffect(()=>{void load();},[load]);
 async function post(url:string,payload:Record<string,unknown>,key:string){
  setBusy(key);setError("");
  try { const r=await fetch(url,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(payload)});const d=await r.json();if(!r.ok)throw new Error(d.error?.message??"Operação não autorizada.");await load(); }
  catch(e){setError(e instanceof Error?e.message:"Erro inesperado.");}finally{setBusy("");}
 }
 return <main className="shell" style={{padding:"34px 0 80px"}}>
  <Link href="/dashboard" className="muted">← Painel do comerciante</Link>
  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:20,margin:"30px 0",flexWrap:"wrap"}}><div><span className="eyebrow">Operações internas</span><h1 style={{fontSize:34,margin:"10px 0"}}>Administração</h1><p className="muted">Gestão da operação e acompanhamento de reservas legadas.</p></div><div style={{display:"flex",gap:10,flexWrap:"wrap"}}><Link className="btn btn-primary" href="/admin/billing">Billing & Licenças ↗</Link><button className="btn btn-light" onClick={()=>void load()}>Atualizar</button></div></div>
  {error&&<div className="form-error">{error}</div>}
  {loading?<p className="muted">A carregar…</p>:rows.length===0?<div className="dash-panel"><p className="muted">Não existem reservas para apresentar. Se não tiveres permissões, confirma que o teu utilizador foi incluído em admin_members.</p></div>:rows.map(r=><article key={r.id} className="dash-panel" style={{marginBottom:16}}>
   <div style={{display:"flex",justifyContent:"space-between",gap:16,flexWrap:"wrap"}}><div><strong>{r.company_name||r.display_name}</strong><div className="muted" style={{fontSize:13}}>{r.email} · {r.whatsapp||r.telegram||"Sem contacto"}</div></div><span className="demo-pill">{r.status}</span></div>
   <div style={{display:"flex",gap:24,flexWrap:"wrap",margin:"18px 0",fontSize:13}}><span>Plano: <strong>{r.tier_code}</strong></span><span>Quantidade: <strong>{r.quantity}</strong></span><span>Reserva: <strong>€{Number(r.price_eur).toFixed(2)}</strong></span><span>Desconto: <strong>€{Number(r.promotional_discount_eur||0).toFixed(2)}</strong></span></div>
   {r.status!=="PAID"&&r.status!=="FAILED"&&r.status!=="CANCELLED"&&<div style={{borderTop:"1px solid var(--line)",paddingTop:16}}>
    <strong>Confirmar recebimento efetivo por IBAN</strong><p className="muted" style={{fontSize:12}}>Usar apenas depois de confirmar a entrada real dos fundos na conta. O comprovativo, isoladamente, não é confirmação.</p>
    <div className="form-grid">
     <div className="field"><label>Valor efetivamente recebido</label><input type="number" min="0.01" step="0.01" value={amounts[r.id]??""} onChange={e=>setAmounts(v=>({...v,[r.id]:e.target.value}))}/></div>
     <div className="field"><label>Moeda recebida</label><select value={currencies[r.id]??"EUR"} onChange={e=>setCurrencies(v=>({...v,[r.id]:e.target.value}))}><option>EUR</option></select></div>
     <div className="field"><label>Método</label><select value={methods[r.id]??"IBAN"} onChange={e=>setMethods(v=>({...v,[r.id]:e.target.value}))}><option value="IBAN">IBAN</option></select></div>
     <div className="field"><label>Justificação / referência</label><input value={reasons[r.id]??""} onChange={e=>setReasons(v=>({...v,[r.id]:e.target.value}))} placeholder="Referência bancária e verificação realizada"/></div>
    </div>
    <button className="btn btn-primary" disabled={busy===r.id||!amounts[r.id]||!reasons[r.id]||reasons[r.id].length<8} onClick={()=>void post("/api/admin/reservations/paid",{reservation_id:r.id,received_amount:Number(amounts[r.id]),received_currency:currencies[r.id]??"EUR",method:methods[r.id]??"IBAN",reason:reasons[r.id]},r.id)}>{busy===r.id?"A validar…":"Confirmar pagamento recebido"}</button>
   </div>}
   {r.merchant_status==="PAID_PENDING_REVIEW"&&<div style={{borderTop:"1px solid var(--line)",paddingTop:16,marginTop:16}}><strong>Pagamento validado · revisão operacional pendente</strong><div className="field"><label>Justificação da ativação</label><input value={reasons["activate-"+r.merchant_id]??""} onChange={e=>setReasons(v=>({...v,["activate-"+r.merchant_id]:e.target.value}))} placeholder="Verificações concluídas e rota disponível"/></div><button className="btn btn-primary" disabled={busy==="activate-"+r.merchant_id||!(reasons["activate-"+r.merchant_id]??"").trim()||reasons["activate-"+r.merchant_id].length<8} onClick={()=>void post("/api/admin/merchants/activate",{merchant_id:r.merchant_id,reason:reasons["activate-"+r.merchant_id]}, "activate-"+r.merchant_id)}>{busy==="activate-"+r.merchant_id?"A ativar…":"Aprovar e ativar comerciante"}</button></div>}
  </article>)}
 </main>;
}
