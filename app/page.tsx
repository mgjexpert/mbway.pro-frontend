import Link from "next/link";
import PricingSection from "./pricing-section";
import { PaymentBrandRail } from "@/components/payment-brand-rail";
import { SiteHeader } from "@/components/site-header";
import { LivingGrid } from "@/components/living-grid";
import { SeasonalDecor } from "@/components/seasonal-decor";
import { DashboardPreview } from "@/components/dashboard-preview";
import { Icon } from "@/components/ui/icon";
import { OpenCopilot } from "@/components/copilot";
import { getSeason } from "@/lib/season";
export const revalidate = 3600;

const steps = [
  ["document", "1. Regista-te", "Cria a tua conta no MBWAY.PRO."],
  ["shield", "2. Explora e prepara", "Conhece a DEMO e completa o teu perfil."],
  [
    "layers",
    "3. Escolhe a licença",
    "Consulta o catálogo e as condições aplicáveis.",
  ],
  [
    "play",
    "4. Acompanha a ativação",
    "Confirmação financeira e validação da conta.",
  ],
];
const assurances = [
  ["shield", "Segurança em cada etapa", "Dados e permissões sob controlo."],
  ["document", "Onboarding acompanhado", "Informação clara, passo a passo."],
  ["bolt", "Uma visão da operação", "Licenças e estados num só lugar."],
  ["support", "Apoio à integração", "Orientação para o próximo passo."],
  ["lock", "Controlo de acesso", "Acesso sujeito a validação."],
];
export default function HomePage() {
  const season = getSeason();
  return (
    <div
      className="mbpro-site public-landing"
      data-season={season.theme}
      data-intensity={season.intensity}
    >
      <a className="skip-link" href="#conteudo">
        Saltar para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo">
        <section
          className="launch-hero landing-hero"
          data-landing="design-003"
          id="produto"
          aria-labelledby="hero-heading"
        >
          <LivingGrid />
          <SeasonalDecor />
          <div className="hero-container">
            <div className="hero-composition">
              <div className="hero-copy">
                <p className="landing-kicker">
                  <span /> Plataforma MB-Pro
                </p>
                <h1 id="hero-heading">
                  Prepara o teu negócio
                  <em>para o próximo pagamento.</em>
                </h1>
                <p className="hero-lead">
                  Explora o painel, encontra a licença indicada para a tua
                  operação e acompanha a ativação da conta.
                </p>
                <ul className="hero-benefits">
                  <li>
                    <Icon name="check" size={14} /> Acesso DEMO antes de comprar
                  </li>
                  <li>
                    <Icon name="check" size={14} /> Onboarding acompanhado
                  </li>
                  <li>
                    <Icon name="check" size={14} /> Controlo num só lugar
                  </li>
                </ul>
                <div className="hero-ctas">
                  <Link className="btn btn-primary" href="/register">
                    Criar conta DEMO <Icon name="arrow" size={18} />
                  </Link>
                  <Link className="btn btn-outline" href="/demo">
                    <Icon name="play" size={17} /> Ver demonstração
                  </Link>
                </div>
                <p className="hero-disclaimer">
                  <Icon name="shield" size={16} /> Processamento de clientes
                  sujeito a homologação e validação.
                </p>
              </div>
              <DashboardPreview />
            </div>
          </div>
        </section>
        <div className="landing-body">
          <section
            className="payment-section"
            id="metodos"
            aria-labelledby="payment-heading"
          >
            <div className="ruled-heading">
              <span />
              <h2 id="payment-heading">Meios de pagamento</h2>
              <span />
            </div>
            <p className="payment-context">
              Licenças: consulta os meios no checkout. Processamento de
              clientes: ainda indisponível nesta fase.
            </p>
            <PaymentBrandRail />
          </section>
          <section
            className="copilot-strip"
            aria-labelledby="copilot-strip-heading"
          >
            <div className="copilot-symbol">
              <Icon name="sparkle" size={28} />
            </div>
            <div className="copilot-strip-copy">
              <h2 id="copilot-strip-heading">Onboarding e acompanhamento</h2>
              <p>
                O teu próximo passo, com mais clareza. Conhece as licenças,
                <br className="desktop-break" /> prepara o perfil e acompanha os
                estados da tua operação.
              </p>
            </div>
            <div className="copilot-teaser">
              <span className="ai-symbol">
                <Icon name="sparkle" size={20} />
              </span>
              <div>
                <strong>
                  Copilot MB-Pro <span>Guia informativo</span>
                </strong>
                <p>Vamos conhecer a plataforma?</p>
              </div>
              <OpenCopilot className="btn btn-primary">
                Abrir guia <Icon name="arrow" size={15} />
              </OpenCopilot>
            </div>
          </section>
          <section
            className="onboarding-strip"
            id="onboarding"
            aria-labelledby="onboarding-heading"
          >
            <div className="onboarding-intro">
              <h2 id="onboarding-heading">
                A tua operação,
                <br />
                passo a passo.
              </h2>
              <p>Começa pela DEMO. Avança com confiança.</p>
            </div>
            <ol>
              {steps.map(([icon, title, copy]) => (
                <li key={title}>
                  <span className="step-icon">
                    <Icon name={icon} size={24} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                  <Icon name="chevron" size={17} />
                </li>
              ))}
            </ol>
          </section>
          <section className="assurances" aria-label="Princípios da plataforma">
            {assurances.map(([icon, title, copy]) => (
              <div key={title}>
                <Icon name={icon} size={28} />
                <span>
                  <strong>{title}</strong>
                  <small>{copy}</small>
                </span>
              </div>
            ))}
          </section>
          <div className="catalog-section">
            <PricingSection />
          </div>
          <section className="platform-note">
            <div>
              <span className="eyebrow">Uma experiência MBWAY.PRO</span>
              <h2>O próximo passo começa contigo.</h2>
              <p>
                Conhece primeiro. Escolhe depois. Sem confundir demonstração com
                operação real.
              </p>
            </div>
            <Link href="/register" className="btn btn-primary">
              Criar conta DEMO <Icon name="arrow" size={17} />
            </Link>
          </section>
          <footer className="institutional-footer">
            <div>
              <strong>
                MB-Pro <span>por MBWAY.PRO</span>
              </strong>
              <p>Pagamentos · Licenças · Onboarding</p>
            </div>
            <nav aria-label="Navegação institucional">
              <Link href="/dashboard/developers">Developers</Link>
              <Link href="/dashboard/support">Suporte</Link>
              <Link href="/login">Iniciar sessão</Link>
            </nav>
            <p>
              © {new Date().getFullYear()} MBWAY.PRO. A disponibilidade de
              funcionalidades depende de validação técnica e contratual. As
              contas virtuais de licenciamento não são contas bancárias.
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
