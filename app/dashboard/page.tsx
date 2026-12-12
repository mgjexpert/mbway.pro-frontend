"use client";
import Link from "next/link";
import { useState } from "react";
import {
  accountPresentation,
  useMerchant,
  type License,
} from "@/components/merchant-context";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  ErrorState,
  Skeleton,
  Toast,
} from "@/components/ui/primitives";
import { Icon } from "@/components/ui/icon";
import { OperationChart } from "@/components/operation-chart";
import { BrandMark } from "@/components/brand";
const demoLicenses: License[] = [
  {
    id: "demo-1",
    public_code: "DEMO-LIC-001",
    tier_code: "D0 Limited",
    status: "ACTIVE",
    is_perpetual: true,
  },
  {
    id: "demo-2",
    public_code: "DEMO-LIC-002",
    tier_code: "D0 Unlimited",
    status: "ACTIVE",
    is_perpetual: true,
  },
  {
    id: "demo-3",
    public_code: "DEMO-LIC-003",
    tier_code: "D3 Unlimited",
    status: "PENDING",
    is_perpetual: true,
  },
];
export default function DashboardPage() {
  const { profile, licenses, loading, error, licenseError, refresh } =
    useMerchant();
  const [expanded, setExpanded] = useState(false),
    [copied, setCopied] = useState("");
  const merchant = profile?.merchant,
    state = accountPresentation(merchant),
    rows = state.demo ? demoLicenses : licenses;
  const activeCount = rows.filter((l) => l.status === "ACTIVE").length;
  const emailConfirmed = profile?.user?.email_confirmed === true;
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied("Referência copiada.");
    } catch {
      setCopied("Não foi possível copiar. Seleciona a referência manualmente.");
    }
  }
  if (loading)
    return (
      <main className="premium-dashboard dashboard-loading" aria-busy="true">
        <BrandMark animated />
        <p role="status">A carregar o teu espaço…</p>
        <div className="metric-grid">
          {[1, 2, 3, 4].map((v) => (
            <Skeleton key={v} className="metric-skeleton" />
          ))}
        </div>
        <Skeleton className="chart-skeleton" />
      </main>
    );
  if (error || !profile)
    return (
      <main className="premium-dashboard">
        <ErrorState retry={refresh}>
          {error || "Não foi possível obter o perfil da conta."}
        </ErrorState>
      </main>
    );
  return (
    <main className="premium-dashboard">
      <header className="dashboard-heading">
        <div>
          <span className="eyebrow">A TUA OPERAÇÃO, NUM SÓ LUGAR</span>
          <h1>
            Bom dia,{" "}
            {merchant?.company_name || merchant?.display_name || "bem-vindo"}
          </h1>
          <p>Aqui tens a visão da tua conta e os próximos passos.</p>
        </div>
        <Button variant="light" onClick={refresh}>
          <Icon name="refresh" size={16} />
          Atualizar
        </Button>
      </header>
      <div
        className={`account-notice ${state.restricted ? "notice-restricted" : ""}`}
      >
        <span>
          <Icon
            name={state.demo ? "layers" : state.restricted ? "lock" : "shield"}
            size={18}
          />
          <strong>
            {state.demo
              ? "Estás no modo DEMO."
              : state.restricted
                ? "A tua conta necessita de acompanhamento."
                : state.active
                  ? "Estado confirmado pela plataforma."
                  : "Vamos preparar a tua operação."}
          </strong>
          <span>
            {state.demo
              ? "Os exemplos abaixo são sintéticos e não permitem operações reais."
              : state.restricted
                ? "Consulta o suporte para conhecer os próximos passos."
                : state.active
                  ? "A disponibilidade de processamento depende das permissões da tua conta."
                  : "A ativação depende da confirmação financeira e das validações aplicáveis."}
          </span>
        </span>
        <Badge
          tone={
            state.demo
              ? "demo"
              : state.restricted
                ? "danger"
                : state.active
                  ? "success"
                  : "warning"
          }
        >
          {state.label}
        </Badge>
      </div>
      <div className="metric-grid">
        <Card>
          <span className="metric-label">
            <Icon name="layers" />
            Licenças ativas
          </span>
          <strong className="metric-number">
            {licenseError && !state.demo ? "—" : activeCount}
          </strong>
          <small>
            {state.demo
              ? "Exemplos de licenças DEMO"
              : licenseError
                ? "Consulta indisponível"
                : "Confirmadas pela plataforma"}
          </small>
        </Card>
        <Card>
          <span className="metric-label">
            <Icon name="chart" />
            Processamento
          </span>
          <strong className="metric-status">
            {state.demo
              ? "Simulado"
              : merchant?.processing_enabled === true && state.active
                ? "Autorizado"
                : "Indisponível"}
          </strong>
          <small>
            {state.demo
              ? "Sem transações reais"
              : "Estado devolvido pelo servidor"}
          </small>
        </Card>
        <Card>
          <span className="metric-label">
            <Icon name="shield" />
            Estado da conta
          </span>
          <strong
            className={`metric-status ${state.restricted ? "text-danger" : ""}`}
          >
            {state.label}
          </strong>
          <small>
            {state.demo
              ? "Explora antes de decidir"
              : state.active
                ? "Conta validada"
                : "Acompanha a tua ativação"}
          </small>
        </Card>
        <Card>
          <span className="metric-label">
            <Icon name="check" />
            Onboarding
          </span>
          <strong className="metric-status">
            {state.demo
              ? "Explorar"
              : state.active
                ? "Conta ativa"
                : "Em acompanhamento"}
          </strong>
          <small>
            {emailConfirmed
              ? "Email confirmado"
              : "Consulta os próximos passos"}
          </small>
        </Card>
      </div>
      <div className="dashboard-primary-grid">
        {state.demo ? (
          <OperationChart />
        ) : (
          <Card title="Visão operacional" action={<Badge>Dados reais</Badge>}>
            <EmptyState title="As tuas operações, com contexto." icon="chart">
              {state.restricted
                ? "Os indicadores operacionais estão indisponíveis para esta conta."
                : "As métricas e filtros de período ficarão disponíveis quando existir uma fonte operacional integrada. Não apresentamos estimativas como dados reais."}
            </EmptyState>
            <Link className="text-link" href="/dashboard/payments">
              Consultar pagamentos
              <Icon name="arrow" size={15} />
            </Link>
          </Card>
        )}
        <Card
          className="next-steps-card"
          title="Próximos passos"
          action={
            <span className="muted">
              {emailConfirmed ? "Email confirmado" : "A tua jornada"}
            </span>
          }
        >
          <div className="journey-status">
            <Icon name="shield" size={18} />
            <span>
              {state.active ? "Conta validada" : "Acompanhamento por etapas"}
            </span>
          </div>
          <p className="progress-caption">
            {emailConfirmed
              ? "Primeiro passo confirmado. As restantes validações são acompanhadas pela equipa."
              : "O progresso detalhado será disponibilizado após validação."}
          </p>
          <ul className="next-step-list">
            <li>
              <span className={emailConfirmed ? "step-done" : "step-open"}>
                <Icon name={emailConfirmed ? "check" : "mail"} size={14} />
              </span>
              <span>
                {emailConfirmed ? "Email confirmado" : "Confirma o teu email"}
              </span>
            </li>
            <li>
              <Link href="/dashboard/onboarding">
                <span className="step-open">
                  <Icon name="shield" size={14} />
                </span>
                {state.restricted
                  ? "Consultar acompanhamento"
                  : "Completar o onboarding"}
                <Icon name="chevron" size={14} />
              </Link>
            </li>
            <li>
              <Link href="/dashboard/licenses">
                <span className="step-open">
                  <Icon name="layers" size={14} />
                </span>
                {state.active
                  ? "Gerir as tuas licenças"
                  : "Acompanhar as licenças"}
                <Icon name="chevron" size={14} />
              </Link>
            </li>
          </ul>
          <div className="next-step-note">
            <Icon name="lock" size={16} />
            <span>
              Uma licença ativa não substitui as permissões de processamento da
              conta.
            </span>
          </div>
        </Card>
      </div>
      <section className="quick-actions">
        <h2>Ações rápidas</h2>
        <div>
          {[
            ["/dashboard/reservations", "layers", "Explorar licenças"],
            ["/dashboard/licenses", "wallet", "Ver licenças"],
            ["/dashboard/api-keys", "code", "Chaves API"],
            ["/dashboard/developers", "book", "Documentação API"],
            ["/dashboard/support", "support", "Abrir suporte"],
          ].map(([href, icon, label], i) => (
            <Link
              key={href}
              className={`btn ${i === 0 && !state.restricted ? "btn-primary" : "btn-light"}`}
              href={href}
            >
              <Icon name={icon} size={21} />
              {label}
            </Link>
          ))}
        </div>
      </section>
      <div className="dashboard-secondary-grid">
        <Card
          title="Últimos eventos"
          action={
            <Badge tone={state.demo ? "demo" : "neutral"}>
              {state.demo ? "DEMO" : "Licenças"}
            </Badge>
          }
        >
          {state.demo ? (
            <ol className="activity-timeline">
              {[
                [
                  "Licença de exemplo ativada",
                  "Referência DEMO-LIC-001 · Simulação",
                ],
                [
                  "Perfil de demonstração preparado",
                  "Um espaço seguro para conhecer a plataforma",
                ],
                [
                  "Jornada de onboarding",
                  "Explora cada etapa antes de começar",
                ],
              ].map(([title, detail], i) => (
                <li key={title}>
                  <i className={i === 1 ? "blue" : ""} />
                  <div>
                    <strong>{title}</strong>
                    <p>{detail}</p>
                  </div>
                  <span>Exemplo</span>
                </li>
              ))}
            </ol>
          ) : licenseError ? (
            <ErrorState retry={refresh}>{licenseError}</ErrorState>
          ) : rows.some((l) => l.activated_at) ? (
            <ol className="activity-timeline">
              {rows
                .filter((l) => l.activated_at)
                .slice(0, 3)
                .map((l) => (
                  <li key={l.id}>
                    <i />
                    <div>
                      <strong>Licença ativada</strong>
                      <p>{l.public_code}</p>
                    </div>
                    <time>
                      {new Date(l.activated_at!).toLocaleDateString("pt-PT")}
                    </time>
                  </li>
                ))}
            </ol>
          ) : (
            <EmptyState title="A tua atividade começa aqui." icon="clock">
              Os eventos de ativação aparecerão quando forem confirmados pela
              plataforma.
            </EmptyState>
          )}
        </Card>
        <Card
          title="As tuas licenças"
          action={
            <Link href="/dashboard/licenses" className="text-link">
              Ver todas
              <Icon name="chevron" size={14} />
            </Link>
          }
        >
          {licenseError && !state.demo ? (
            <ErrorState retry={refresh}>{licenseError}</ErrorState>
          ) : rows.length ? (
            <>
              <div
                className="license-table"
                role="table"
                aria-label={
                  state.demo
                    ? "Licenças de demonstração"
                    : "Licenças adquiridas"
                }
              >
                {rows.slice(0, expanded ? undefined : 3).map((l) => (
                  <div className="license-row" role="row" key={l.id}>
                    <span role="cell" className="surface-icon">
                      <Icon name="layers" />
                    </span>
                    <div role="cell">
                      <strong>{l.tier_code.replaceAll("_", " ")}</strong>
                      <button
                        className="reference-copy"
                        onClick={() => copy(l.public_code)}
                        title="Copiar referência"
                      >
                        {l.public_code}
                      </button>
                    </div>
                    <span role="cell">
                      <Badge
                        tone={l.status === "ACTIVE" ? "success" : "warning"}
                      >
                        {l.status === "ACTIVE"
                          ? "Ativa"
                          : l.status === "PENDING"
                            ? "Em preparação"
                            : l.status}
                      </Badge>
                    </span>
                  </div>
                ))}
              </div>
              {rows.length > 3 && (
                <Button variant="ghost" onClick={() => setExpanded(!expanded)}>
                  {expanded ? "Mostrar menos" : "Mostrar todas"}
                </Button>
              )}
              <p className="license-note">
                {state.demo
                  ? "Referências fictícias, exclusivas da demonstração."
                  : "Referências de licenciamento. Não são contas bancárias."}
              </p>
            </>
          ) : (
            <EmptyState title="Ainda não tens licenças." icon="layers">
              Explora o catálogo e consulta as condições de cada licença.
            </EmptyState>
          )}
        </Card>
      </div>
      <footer className="dashboard-footer">
        <span>MBWAY.PRO · Clareza em cada etapa.</span>
        <Link href="/dashboard/releases">
          Liberações previstas
          <Icon name="arrow" size={13} />
        </Link>
      </footer>
      {copied && (
        <Toast>
          {copied}
          <button onClick={() => setCopied("")} aria-label="Fechar aviso">
            <Icon name="close" size={14} />
          </button>
        </Toast>
      )}
    </main>
  );
}
