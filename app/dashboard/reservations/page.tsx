"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

type Plan = {
  code: string;
  name: string;
  description?: string;
  original_price_eur: number | string;
  current_price_eur: number | string;
  discount_percent: number | string;
};
type Checkout = {
  order_id: string;
  payment_id: string;
  status: string;
  amount_eur: number;
  amount_brl: number;
  fx_rate: number;
  pix: {
    copy_paste?: string | null;
    qr_code_base64?: string | null;
    qr_code_url?: string | null;
  };
};
type OrderDetail = {
  id: string;
  status: string;
  amount_brl: number | string;
  payment?: {
    status: string;
    pix_copy_paste?: string | null;
    pix_qr_code_base64?: string | null;
    pix_qr_code_url?: string | null;
  } | null;
};
const finalStates = new Set(["PAID", "CANCELLED", "EXPIRED", "REFUNDED"]);

export default function ReservationPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [tier, setTier] = useState("");
  const [payerName, setPayerName] = useState("");
  const [payerDocument, setPayerDocument] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [checkout, setCheckout] = useState<Checkout | null>(null);
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const posting = useRef(false);
  const checking = useRef(false);
  const isFinal = finalStates.has(order?.status ?? "");
  const [copied, setCopied] = useState(false);
  const selected = useMemo(
    () => plans.find((p) => p.code === tier),
    [plans, tier],
  );

  useEffect(() => {
    fetch("/api/plans", { cache: "no-store" })
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok)
          throw new Error(
            d.error?.message || "Não foi possível carregar os planos.",
          );
        const items = Array.isArray(d.data?.plans) ? d.data.plans : [];
        setPlans(items);
        if (items[0]) setTier(items[0].code);
      })
      .catch((e) =>
        setError(e instanceof Error ? e.message : "Erro ao carregar planos."),
      )
      .finally(() => setLoading(false));
  }, []);

  const refreshOrder = useCallback(async () => {
    if (!checkout?.order_id || checking.current) return;
    checking.current = true;
    try {
      const r = await fetch(`/api/billing/orders/${checkout.order_id}`, {
        cache: "no-store",
      });
      const d = await r.json();
      if (!r.ok)
        throw new Error(
          d.error?.message || "Não foi possível consultar o pagamento.",
        );
      setOrder(d.data as OrderDetail);
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Erro ao atualizar o estado do pagamento.",
      );
    } finally {
      checking.current = false;
    }
  }, [checkout?.order_id]);

  useEffect(() => {
    if (!checkout?.order_id || isFinal) return;
    const timer = window.setInterval(() => {
      void refreshOrder();
    }, 7000);
    return () => window.clearInterval(timer);
  }, [checkout?.order_id, isFinal, refreshOrder]);

  async function startCheckout() {
    if (posting.current || checkout) return;
    posting.current = true;
    setSaving(true);
    setError("");
    setOrder(null);
    try {
      const r = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          tier_code: tier,
          payer_name: payerName,
          payer_document: payerDocument.replace(/\D/g, ""),
        }),
      });
      const d = await r.json();
      if (!r.ok)
        throw new Error(
          d.error?.message || "Não foi possível criar o checkout PIX.",
        );
      setCheckout(d.data as Checkout);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro inesperado.");
    } finally {
      posting.current = false;
      setSaving(false);
    }
  }
  async function copyPix() {
    if (isFinal || !checkout?.pix.copy_paste) return;
    try {
      await navigator.clipboard.writeText(checkout.pix.copy_paste);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setError(
        "Não foi possível copiar. Seleciona o código PIX no campo acima.",
      );
    }
  }

  return (
    <main className="shell" style={{ padding: "34px 0 80px" }}>
      <Link href="/dashboard" className="muted">
        ← Voltar ao painel
      </Link>
      <div
        style={{
          maxWidth: 720,
          margin: "36px auto",
          background: "white",
          border: "1px solid var(--line)",
          borderRadius: 22,
          padding: 30,
        }}
      >
        <span className="eyebrow">Licença MBWAY.PRO</span>
        <h1 style={{ fontSize: 34, margin: "12px 0" }}>
          Compra única. Acesso permanente.
        </h1>
        <p className="muted" style={{ lineHeight: 1.65 }}>
          Escolhe o plano da tua conta. O pagamento é realizado por PIX em
          reais. A plataforma emite a licença após confirmar o pagamento. O
          acesso depende do estado da conta.
        </p>
        {!checkout && (
          <>
            {loading ? (
              <p className="muted">A carregar planos…</p>
            ) : (
              <div className="field">
                <label htmlFor="tier">Plano</label>
                <select
                  id="tier"
                  value={tier}
                  onChange={(e) => setTier(e.target.value)}
                >
                  {plans.map((p) => (
                    <option key={p.code} value={p.code}>
                      {p.name} — €{Number(p.current_price_eur).toFixed(2)}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div className="field">
              <label htmlFor="payer-name">Nome do pagador</label>
              <input
                id="payer-name"
                value={payerName}
                onChange={(e) => setPayerName(e.target.value)}
                placeholder="Nome completo"
                autoComplete="name"
              />
            </div>
            <div className="field">
              <label htmlFor="payer-document">CPF do pagador</label>
              <input
                id="payer-document"
                inputMode="numeric"
                maxLength={14}
                value={payerDocument}
                onChange={(e) =>
                  setPayerDocument(
                    e.target.value.replace(/\D/g, "").slice(0, 11),
                  )
                }
                placeholder="11 dígitos"
                autoComplete="off"
              />
            </div>
            {selected && (
              <div
                style={{
                  background: "#f5f8f5",
                  borderRadius: 14,
                  padding: 18,
                  margin: "20px 0",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 8,
                  }}
                >
                  <span className="muted">Preço da licença</span>
                  <strong>
                    €{Number(selected.current_price_eur).toFixed(2)}
                  </strong>
                </div>
                {Number(selected.discount_percent) > 0 && (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 8,
                    }}
                  >
                    <span className="muted">Preço original</span>
                    <span style={{ textDecoration: "line-through" }}>
                      €{Number(selected.original_price_eur).toFixed(2)}
                    </span>
                  </div>
                )}
                <div
                  style={{
                    borderTop: "1px solid var(--line)",
                    paddingTop: 12,
                    fontSize: 13,
                  }}
                  className="muted"
                >
                  O total final em BRL e a taxa EUR/BRL serão fixados no momento
                  do checkout.
                </div>
              </div>
            )}
            {error && (
              <div role="alert" className="form-error">
                {error}
              </div>
            )}
            <button
              className="btn btn-primary full"
              disabled={
                loading ||
                saving ||
                !tier ||
                payerName.trim().length < 2 ||
                payerDocument.length !== 11
              }
              onClick={startCheckout}
            >
              {saving
                ? "A criar pagamento PIX…"
                : "Continuar para pagamento PIX ↗"}
            </button>
          </>
        )}
        {checkout && (
          <div style={{ marginTop: 24 }}>
            <div className="demo-pill">
              Encomenda {checkout.order_id.slice(0, 8).toUpperCase()}
            </div>
            <h2 style={{ fontSize: 24, margin: "18px 0 8px" }}>
              {isFinal ? "Resumo da encomenda" : "Paga com PIX"}
            </h2>
            <p className="muted">
              Valor:{" "}
              <strong>R$ {Number(checkout.amount_brl).toFixed(2)}</strong> ·
              Referência EUR: €{Number(checkout.amount_eur).toFixed(2)}
            </p>
            {!isFinal && checkout.pix.qr_code_base64 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  padding: 18,
                }}
              >
                <img
                  src={checkout.pix.qr_code_base64}
                  alt="QR Code PIX"
                  style={{
                    width: 260,
                    maxWidth: "100%",
                    height: "auto",
                    imageRendering: "pixelated",
                  }}
                />
              </div>
            )}
            {!isFinal &&
              !checkout.pix.qr_code_base64 &&
              checkout.pix.qr_code_url && (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    padding: 18,
                  }}
                >
                  <img
                    src={checkout.pix.qr_code_url}
                    alt="QR Code PIX"
                    style={{ width: 260, maxWidth: "100%", height: "auto" }}
                  />
                </div>
              )}
            {!isFinal && checkout.pix.copy_paste && (
              <div className="field">
                <label htmlFor="pix-copy">PIX copia e cola</label>
                <textarea
                  id="pix-copy"
                  readOnly
                  value={checkout.pix.copy_paste}
                  rows={4}
                  style={{
                    width: "100%",
                    padding: 12,
                    borderRadius: 10,
                    border: "1px solid var(--line)",
                  }}
                />
                <button
                  className="btn btn-light"
                  style={{ marginTop: 8 }}
                  onClick={() => void copyPix()}
                >
                  {copied ? "Copiado ✓" : "Copiar código PIX"}
                </button>
              </div>
            )}
            <div className="dash-panel" style={{ marginTop: 18 }}>
              <strong>
                Estado do pagamento: {order?.payment?.status || "PENDING"}
              </strong>
              <p className="muted" style={{ fontSize: 13, marginTop: 8 }}>
                Esta página atualiza automaticamente. A plataforma confirma o
                pagamento antes de emitir a licença.
              </p>
              <button
                className="btn btn-light"
                onClick={() => void refreshOrder()}
              >
                Atualizar estado
              </button>
            </div>
            {order?.status === "PAID" && (
              <div className="form-success" style={{ marginTop: 18 }}>
                <strong>Pagamento confirmado.</strong>
                <p>
                  Consulta no painel as licenças e funcionalidades
                  disponibilizadas à tua conta.
                </p>
                <Link className="btn btn-primary" href="/dashboard">
                  Abrir dashboard ↗
                </Link>
              </div>
            )}
            {error && (
              <div
                role="alert"
                className="form-error"
                style={{ marginTop: 12 }}
              >
                {error}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
