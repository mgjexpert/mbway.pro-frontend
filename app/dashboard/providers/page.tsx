"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";

type Provider={id:string;provider_type:string;account_label:string;provider_account_id?:string;connection_status:string;capabilities?:{charges_enabled?:boolean;livemode?:boolean};created_at:string};
export default function ProvidersPage(){
  const [rows,setRows]=useState<Provider[]>([]);
  const [secret,setSecret]=useState("");
  const [publishable,setPublishable]=useState("");
  const [webhook,setWebhook]=useState("");
  const [loading,setLoading]=useState(true);
  const [saving,setSaving]=useState(false);
  const [error,setError]=useState("");
  const [notice,setNotice]=useState("");
  const load=useCallback(async()=>{
    setLoading(true);
    try{const r=await fetch("/api/providers",{cache:"no-store"});const d=await r.json();if(!r.ok)throw new Error(d.error?.message||"Não foi possível carregar os providers.");setRows(Array.isArray(d.data)?d.data:[]);}
    catch(e){setError(e instanceof Error?e.message:"Erro ao carregar providers.");}
    finally{setLoading(false);}
  },[]);
  useEffect(()=>{void load();},[load]);
  async function connect(e:FormEvent){
    e.preventDefault();setSaving(true);setError("");setNotice("");
    try{
      const r=await fetch("/api/providers/stripe/connect",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({secret_key:secret,publishable_key:publishable,webhook_secret:webhook})});
      const d=await r.json();if(!r.ok)throw new Error(d.error?.message||"Não foi possível validar a conta Stripe.");
      setSecret("");setPublishable("");setWebhook("");setNotice(`Stripe validada: ${d.data?.account_id||"conta conectada"} · ${d.data?.connection_status||"CONNECTED"}`);
      await load();
    }catch(e){setError(e instanceof Error?e.message:"Erro ao conectar Stripe.");}
    finally{setSaving(false);}
  }
  return <main className="shell" style={{padding:"34px 0 80px"}}>
    <Link href="/dashboard" className="muted">← Voltar ao painel</Link>
    <div style={{maxWidth:860,margin:"34px auto"}}>
      <span className="eyebrow">Configuração de pagamentos</span>
      <h1 style={{fontSize:34,margin:"10px 0"}}>Providers da tua conta</h1>
      <p className="muted" style={{lineHeight:1.65}}>Liga a tua própria conta Stripe. As credenciais são enviadas ao backend por HTTPS, validadas diretamente com a Stripe e guardadas cifradas. Nunca voltam a ser apresentadas.</p>
      <div className="dash-panel" style={{marginTop:22}}>
        <div style={{display:"flex",justifyContent:"space-between",gap:12,alignItems:"center",flexWrap:"wrap"}}>
          <div><strong>Stripe</strong><p className="muted" style={{fontSize:13,marginTop:5}}>Cartões e Payment Intents · começa em modo de teste</p></div>
          <span className="demo-pill">Ligação por comerciante</span>
        </div>
        <form onSubmit={connect} style={{marginTop:18}}>
          <div className="field"><label htmlFor="stripe-secret">Secret Key</label><input id="stripe-secret" type="password" autoComplete="new-password" value={secret} onChange={e=>setSecret(e.target.value)} placeholder="sk_test_…" required/></div>
          <div className="field"><label htmlFor="stripe-publishable">Publishable Key</label><input id="stripe-publishable" type="password" autoComplete="off" value={publishable} onChange={e=>setPublishable(e.target.value)} placeholder="pk_test_…"/></div>
          <div className="field"><label htmlFor="stripe-webhook">Webhook Signing Secret</label><input id="stripe-webhook" type="password" autoComplete="new-password" value={webhook} onChange={e=>setWebhook(e.target.value)} placeholder="whsec_…"/></div>
          <p className="muted" style={{fontSize:12,lineHeight:1.6}}>Webhook endpoint a configurar no Stripe: <strong>https://api.mbway.pro/api/webhooks/stripe</strong>. Subscreve payment_intent.succeeded, payment_intent.payment_failed e payment_intent.canceled. Podes ligar a conta primeiro e acrescentar o webhook secret quando o criares.</p>
          {error&&<div className="form-error">{error}</div>}
          {notice&&<div className="form-success">{notice}</div>}
          <button className="btn btn-primary" type="submit" disabled={saving||secret.length<10}>{saving?"A validar e cifrar credenciais…":"Validar e ligar Stripe ↗"}</button>
        </form>
      </div>
      <div className="dash-panel" style={{marginTop:18}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><strong>Contas ligadas</strong><button className="btn btn-light" onClick={()=>void load()}>Atualizar</button></div>
        {loading?<p className="muted">A carregar…</p>:rows.length===0?<p className="muted" style={{marginTop:12}}>Ainda não existe nenhum provider ligado a esta conta.</p>:rows.map(p=><div key={p.id} style={{display:"flex",justifyContent:"space-between",gap:14,padding:"16px 0",borderBottom:"1px solid var(--line)"}}>
          <div><strong>{p.account_label}</strong><div className="muted" style={{fontSize:12}}>{p.provider_type} · {p.provider_account_id||p.id}</div></div>
          <span className="demo-pill">{p.connection_status}{p.capabilities?.livemode===false?" · TESTE":""}</span>
        </div>)}
      </div>
    </div>
  </main>;
}
