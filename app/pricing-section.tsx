"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Plan {
  code: string;
  name: string;
  description?: string;
  original_price_eur: number | string;
  current_price_eur: number | string;
  discount_percent: number | string;
}
export default function PricingSection() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("/api/plans", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("unavailable")))
      .then((result) => setPlans(Array.isArray(result?.data?.plans) ? result.data.plans : []))
      .catch(() => setPlans([]))
      .finally(() => setLoading(false));
  }, []);

  return <section className="section" id="planos">
    <div className="section-heading">
      <div><span className="eyebrow">Planos de adesão</span><h2>Escolhe a modalidade<br/>da tua operação.</h2></div>
      <p>Os valores são apresentados em euros. As condições operacionais dependem da validação da conta, dos providers disponíveis e dos termos aplicáveis.</p>
    </div>
    {loading && <p className="muted">A carregar os planos...</p>}
    {!loading && plans.length === 0 && <p className="muted">Os planos estarão disponíveis em breve. Podes criar já a tua conta DEMO.</p>}
    <div className="feature-grid">
      {plans.map((plan) => {
        const original = Number(plan.original_price_eur);
        const current = Number(plan.current_price_eur);
        const discount = Number(plan.discount_percent);
        return <article className="feature-card" key={plan.code}>
          <span className="eyebrow">{plan.code.replaceAll("_", " ")}</span>
          <h3 style={{fontSize:22,marginTop:18}}>{plan.name}</h3>
          <div style={{display:"flex",alignItems:"baseline",gap:9,margin:"18px 0 8px"}}>
            <strong style={{fontFamily:"Manrope,sans-serif",fontSize:34,letterSpacing:-1.5}}>€{current.toFixed(2)}</strong>
            {discount > 0 && <span style={{color:"#7c8982",textDecoration:"line-through",fontSize:14}}>€{original.toFixed(2)}</span>}
          </div>
          {discount > 0 && <span className="demo-pill" style={{background:"#e3f4e9",color:"#176b50"}}>-{discount}% campanha</span>}
          <p style={{minHeight:66}}>{plan.description}</p>
          <Link className="btn btn-primary" href="/register" style={{marginTop:12}}>Começar <span>↗</span></Link>
        </article>;
      })}
    </div>
  </section>;
}
