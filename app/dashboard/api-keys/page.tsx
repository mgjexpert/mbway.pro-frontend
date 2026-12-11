"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
type KeyRow = { id:string; label:string; key_prefix:string; status:string; last_used_at?:string|null; created_at:string };
export default function ApiKeysPage() {
  const [rows,setRows]=useState<KeyRow[]>([]);
  const [error,setError]=useState("");
  const [loading,setLoading]=useState(true);
  const load=useCallback(async()=>{
    setError("");setLoading(true);
    try{const r=await fetch("/api/merchant/api-keys",{cache:"no-store"});const d=await r.json();if(!r.ok)throw new Error(d.error?.message||"Não foi possível carregar as chaves.");setRows(Array.isArray(d.data)?d.data:[]);}
    catch(e){setError(e instanceof Error?e.message:"Erro inesperado.");}finally{setLoading(false);}
  },[]);
  useEffect(()=>{void load();},[load]);
  async function revoke(id:string){
    if(!window.confirm("Revogar esta chave? As integrações que a usam deixarão de funcionar."))return;
    try{const r=await fetch(`/api/merchant/api-keys/${encodeURIComponent(id)}`,{method:"DELETE"});const d=await r.json();if(!r.ok)throw new Error(d.error?.message||"Não foi possível revogar.");await load();}
    catch(e){setError(e instanceof Error?e.message:"Erro inesperado.");}
  }
  return <main className="shell" style={{padding:"34px 0 80px"}}>
    <Link href="/dashboard" className="muted">← Painel</Link>
    <div style={{maxWidth:900,margin:"34px auto"}}>
      <span className="eyebrow">Developer access</span>
      <h1 style={{fontSize:34,margin:"10px 0"}}>Chaves API</h1>
      <p className="muted">A emissão de credenciais independentes por licença está em preparação. A criação de chaves antigas foi desativada.</p>
      <Link className="btn btn-light" href="/dashboard/licenses">Consultar licenças</Link>
      <div className="dash-panel" style={{marginTop:18}}><strong>Chaves anteriores</strong>
      {error&&<div className="form-error" style={{marginTop:12}}>{error}</div>}
      {loading?<p>A carregar…</p>:!error&&rows.length===0?<p className="muted">Não existem chaves anteriores registadas.</p>:rows.map(k=><div key={k.id} style={{display:"flex",justifyContent:"space-between",gap:12,padding:"15px 0",flexWrap:"wrap"}}><div><strong>{k.label}</strong><div className="muted">{k.key_prefix}… · {k.status}</div></div>{k.status==="ACTIVE"&&<button className="btn btn-light" onClick={()=>void revoke(k.id)}>Revogar</button>}</div>)}
      </div>
    </div>
  </main>;
}
