"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
type License={id:string;public_code:string;account_reference?:string;tier_code:string;status:string};
type KeyRow = { id:string; license_id?:string|null; label:string; key_prefix:string; status:string; last_used_at?:string|null; created_at:string };
export default function ApiKeysPage() {
  const [rows,setRows]=useState<KeyRow[]>([]);
  const [licenses,setLicenses]=useState<License[]>([]);
  const [licenseId,setLicenseId]=useState("");
  const [newKey,setNewKey]=useState("");
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [loading,setLoading]=useState(true);
  const load=useCallback(async()=>{
    setError("");setLoading(true);
    try{const [r,l]=await Promise.all([fetch("/api/merchant/api-keys",{cache:"no-store"}),fetch("/api/licenses/me",{cache:"no-store"})]);const d=await r.json();const ld=await l.json();if(!r.ok||!l.ok)throw new Error(d.error?.message||ld.error?.message||"Não foi possível carregar as credenciais.");setRows(Array.isArray(d.data)?d.data:[]);setLicenses(Array.isArray(ld.data)?ld.data.filter((item:License)=>item.status==="ACTIVE"&&item.account_reference):[]);}
    catch(e){setError(e instanceof Error?e.message:"Erro inesperado.");}finally{setLoading(false);}
  },[]);
  useEffect(()=>{void load();},[load]);
  async function issue(){
    if(!licenseId||busy)return;
    if(rows.some(k=>k.license_id===licenseId&&k.status==="ACTIVE")&&!window.confirm("Rodar a chave desta licença? A credencial anterior deixará de funcionar."))return;
    setNewKey("");setBusy(true);setError("");
    try{
      const r=await fetch("/api/merchant/api-keys",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({license_id:licenseId,label:"License API key"}),cache:"no-store"});
      const d=await r.json();if(!r.ok)throw new Error(d.error?.message||"Não foi possível emitir a credencial.");
      if(typeof d.data?.key!=="string")throw new Error("Não foi possível apresentar a credencial.");
      setNewKey(d.data.key);await load();
    }catch(e){setError(e instanceof Error?e.message:"Erro inesperado.");}
    finally{setBusy(false);}
  }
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
      <p className="muted">Cada licença ativa tem uma credencial independente. O processamento de clientes finais permanece desativado.</p>
      <Link className="btn btn-light" href="/dashboard/licenses">Consultar licenças</Link>
      <div className="dash-panel" style={{marginTop:18}}>
        <div className="field"><label htmlFor="license-key">Licença</label><select id="license-key" value={licenseId} disabled={busy} onChange={e=>{setLicenseId(e.target.value);setNewKey("");}}><option value="">Selecionar licença ativa</option>{licenses.map(l=><option key={l.id} value={l.id}>{l.tier_code} · {l.account_reference}</option>)}</select></div>
        <button className="btn btn-primary" disabled={busy||loading||!licenseId} onClick={()=>void issue()}>{busy?"A emitir…":rows.some(k=>k.license_id===licenseId&&k.status==="ACTIVE")?"Rodar chave":"Emitir chave"}</button>
        {newKey&&<div className="form-success" style={{marginTop:12}}><strong>A chave é apresentada apenas uma vez.</strong><input readOnly value={newKey} autoComplete="off" style={{width:"100%"}}/><button className="btn btn-light" onClick={()=>setNewKey("")}>Ocultar chave</button></div>}
      </div>
      <div className="dash-panel" style={{marginTop:18}}><strong>Chaves emitidas</strong>
      {error&&<div className="form-error" style={{marginTop:12}}>{error}</div>}
      {loading?<p>A carregar…</p>:!error&&rows.length===0?<p className="muted">Não existem chaves anteriores registadas.</p>:rows.map(k=><div key={k.id} style={{display:"flex",justifyContent:"space-between",gap:12,padding:"15px 0",flexWrap:"wrap"}}><div><strong>{k.label}</strong><div className="muted">{k.key_prefix}… · {k.status}</div><div className="muted">{licenses.find(l=>l.id===k.license_id)?.account_reference||"Licença não disponível"}</div></div>{k.status==="ACTIVE"&&<button className="btn btn-light" onClick={()=>void revoke(k.id)}>Revogar</button>}</div>)}
      </div>
    </div>
  </main>;
}
