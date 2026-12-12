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
  payment_status?: string;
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
  final_amount_eur: number | string;
  fx_rate: number | string;
  amount_brl: number | string;
  payment?: {
    id: string;
    status: string;
    pix_copy_paste?: string | null;
    pix_qr_code_base64?: string | null;
    pix_qr_code_url?: string | null;
  } | null;
};
type CartItem = { tier_code: string; quantity: number };
const ATTEMPT_KEY = "mbway-license-pending";
const terminal = (status?: string) =>
  ["PAID", "CANCELLED", "EXPIRED", "REFUNDED"].includes(status || "");

export default function ReservationPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [requestId, setRequestId] = useState("");
  const inFlight = useRef(false);
  const [payerName, setPayerName] = useState("");
  const [payerDocument, setPayerDocument] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [checkout, setCheckout] = useState<Checkout | null>(null);
  const [order, setOrder] = useState<OrderDetail | null>(null);

  const [copied, setCopied] = useState(false);
  const selected = useMemo(
    () =>
      plans
        .filter((p) => (quantities[p.code] || 0) > 0)
        .map((p) => ({ tier_code: p.code, quantity: quantities[p.code] || 0 })),
    [plans, quantities],
  );
  const units = selected.reduce((sum, item) => sum + item.quantity, 0);
  const total =
    selected.reduce(
      (sum, item) =>
        sum +
        Math.round(
          Number(
            plans.find((p) => p.code === item.tier_code)?.current_price_eur ||
              0,
          ) * 100,
        ) *
          item.quantity,
      0,
    ) / 100;

  useEffect(() => {
    try {
      const saved = JSON.parse(
        sessionStorage.getItem(ATTEMPT_KEY) || "null",
      ) as { request_id: string; items: CartItem[] } | null;
      if (
        saved &&
        /^[a-f0-9-]{36}$/i.test(saved.request_id) &&
        Array.isArray(saved.items)
      ) {
        setRequestId(saved.request_id);
        setQuantities(
          Object.fromEntries(
            saved.items.map((item) => [item.tier_code, item.quantity]),
          ),
        );
        void fetch(
          "/api/billing/orders/" + encodeURIComponent(saved.request_id),
          { cache: "no-store" },
        )
          .then(async (r) => {
            if (r.status === 404) return;
            const d = await r.json();
            if (!r.ok)
              throw new Error(
                d.error?.message || "Não foi possível retomar a encomenda.",
              );
            const o = d.data as OrderDetail;
            setOrder(o);
            setCheckout({
              order_id: o.id,
              payment_id: o.payment?.id || "",
              status: o.status,
              payment_status: o.payment?.status,
              amount_eur: Number(o.final_amount_eur),
              amount_brl: Number(o.amount_brl),
              fx_rate: Number(o.fx_rate),
              pix: {
                copy_paste: o.payment?.pix_copy_paste,
                qr_code_base64: o.payment?.pix_qr_code_base64,
                qr_code_url: o.payment?.pix_qr_code_url,
              },
            });
          })
          .catch((e) =>
            setError(e instanceof Error ? e.message : "Erro ao retomar."),
          );
      }
    } catch {
      setError("Não foi possível recuperar a referência anterior.");
    }
    fetch("/api/plans", { cache: "no-store" })
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok)
          throw new Error(
            d.error?.message || "Não foi possível carregar os planos.",
          );
        const items = Array.isArray(d.data?.plans) ? d.data.plans : [];
        setPlans(items);
      })
      .catch((e) =>
        setError(e instanceof Error ? e.message : "Erro ao carregar planos."),
      )
      .finally(() => setLoading(false));
  }, []);

  const refreshOrder = useCallback(async () => {
    if (!checkout?.order_id) return;
    try {
      const r = await fetch(`/api/billing/orders/${checkout.order_id}`, {
        cache: "no-store",
      });
      const d = await r.json();
      if (!r.ok)
        throw new Error(
          d.error?.message || "Não foi possível consultar o pagamento.",
        );
      const o = d.data as OrderDetail;
      setOrder(o);
      setCheckout((old) =>
        old
          ? {
              ...old,
              status: o.status,
              payment_status: o.payment?.status,
              pix: {
                copy_paste: o.payment?.pix_copy_paste,
                qr_code_base64: o.payment?.pix_qr_code_base64,
                qr_code_url: o.payment?.pix_qr_code_url,
              },
            }
          : old,
      );
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Erro ao atualizar o estado do pagamento.",
      );
    }
  }, [checkout?.order_id]);

  useEffect(() => {
    if (!checkout?.order_id || terminal(order?.status || checkout.status))
      return;
    const timer = window.setInterval(() => {
      void refreshOrder();
    }, 7000);
    return () => window.clearInterval(timer);
  }, [checkout?.order_id, checkout?.status, order?.status, refreshOrder]);

  async function startCheckout() {
    if (inFlight.current || units < 1 || units > 20) return;
    inFlight.current = true;
    setSaving(true);
    setError("");
    setCheckout(null);
    setOrder(null);
    try {
      const id = requestId || crypto.randomUUID();
      setRequestId(id);
      sessionStorage.setItem(
        ATTEMPT_KEY,
        JSON.stringify({ request_id: id, items: selected }),
      );
      const r = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          request_id: id,
          items: selected,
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
      setError(
        (e instanceof Error ? e.message : "Erro inesperado.") +
          " Retoma a mesma encomenda, sem criar uma nova cobrança.",
      );
    } finally {
      inFlight.current = false;
      setSaving(false);
    }
  }
  async function reconcile() {
    if (!checkout?.order_id || saving) return;
    setSaving(true);
    setError("");
    try {
      const r = await fetch(
        "/api/billing/orders/" +
          encodeURIComponent(checkout.order_id) +
          "/reconcile",
        { method: "POST" },
      );
      const d = await r.json();
      if (!r.ok)
        throw new Error(d.error?.message || "Verificação indisponível.");
      await refreshOrder();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao verificar.");
    } finally {
      setSaving(false);
    }
  }
  function newPurchase() {
    if (!terminal(order?.status || checkout?.status)) return;
    sessionStorage.removeItem(ATTEMPT_KEY);
    setRequestId("");
    setCheckout(null);
    setOrder(null);
    setQuantities({});
    setError("");
  }
  async function copyPix() {
    if (
      terminal(order?.status ?? checkout?.status) ||
      !checkout?.pix.copy_paste
    )
      return;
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
          Escolhe as licenças e quantidades. O pagamento é realizado por PIX em
          reais. As licenças são emitidas após confirmação financeira
          independente.
        </p>
        {!checkout && (
          <>
            {loading ? (
              <p className="muted">A carregar planos…</p>
            ) : (
              plans.map((p) => (
                <div className="field" key={p.code}>
                  <label htmlFor={"quantity-" + p.code}>
                    {p.name} — €{Number(p.current_price_eur).toFixed(2)} por
                    unidade
                  </label>
                  <input
                    id={"quantity-" + p.code}
                    type="number"
                    min={0}
                    max={20}
                    step={1}
                    value={quantities[p.code] || 0}
                    disabled={!!requestId || saving}
                    onChange={(e) => {
                      const n = Number(e.target.value);
                      if (Number.isSafeInteger(n) && n >= 0 && n <= 20)
                        setQuantities((old) => ({ ...old, [p.code]: n }));
                    }}
                  />
                </div>
              ))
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
            {units > 0 && (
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
                  <span className="muted">{units} licença(s)</span>
                  <strong>€{total.toFixed(2)}</strong>
                </div>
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
              <div className="form-error" role="alert">
                {error}
              </div>
            )}
            <button
              className="btn btn-primary full"
              disabled={
                loading ||
                saving ||
                units < 1 ||
                units > 20 ||
                payerName.trim().length < 2 ||
                payerDocument.length !== 11
              }
              onClick={startCheckout}
            >
              {saving
                ? "A criar pagamento PIX…"
                : requestId
                  ? "Retomar a mesma encomenda"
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
              {terminal(order?.status || checkout.status)
                ? "Resumo da encomenda"
                : "Paga com PIX"}
            </h2>
            <p className="muted">
              Valor:{" "}
              <strong>R$ {Number(checkout.amount_brl).toFixed(2)}</strong> ·
              Referência EUR: €{Number(checkout.amount_eur).toFixed(2)}
            </p>
            {!terminal(order?.status || checkout.status) &&
              checkout.pix.qr_code_base64 && (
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
            {!terminal(order?.status || checkout.status) &&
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
            {!terminal(order?.status || checkout.status) &&
              checkout.pix.copy_paste && (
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
                Estado do pagamento:{" "}
                {order?.payment?.status || checkout.payment_status || "PENDING"}
              </strong>
              <p className="muted" style={{ fontSize: 13, marginTop: 8 }}>
                Esta página atualiza automaticamente. A ativação ocorre apenas
                depois da confirmação financeira independente.
              </p>
              <button
                className="btn btn-light"
                onClick={() => void refreshOrder()}
              >
                Atualizar estado
              </button>
              {!terminal(order?.status || checkout.status) && (
                <button
                  className="btn btn-light"
                  disabled={saving}
                  onClick={() => void reconcile()}
                >
                  Verificar pagamento
                </button>
              )}
              {!terminal(order?.status || checkout.status) &&
                !checkout.pix.copy_paste &&
                !checkout.pix.qr_code_base64 &&
                !checkout.pix.qr_code_url && (
                  <p className="muted">
                    Pagamento em verificação. Não cries outra cobrança.
                  </p>
                )}
            </div>
            {(order?.status || checkout.status) === "PAID" && (
              <div
                className="form-success"
                role="status"
                style={{ marginTop: 18 }}
              >
                <strong>Pagamento confirmado.</strong>
                <p>Consulta todas as licenças adquiridas no painel.</p>
                <Link className="btn btn-primary" href="/dashboard/licenses">
                  As minhas licenças ↗
                </Link>
              </div>
            )}
            {terminal(order?.status || checkout.status) && (
              <button className="btn btn-light" onClick={newPurchase}>
                Nova compra
              </button>
            )}
            {error && (
              <div
                className="form-error"
                role="alert"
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
