import Link from "next/link";
import PricingSection from "./pricing-section";

const features = [
  { number: "01", title: "Uma operação, uma visão", text: "Acompanha a atividade da tua conta e consulta a informação essencial num único espaço." },
  { number: "02", title: "Controlo sem ruído", text: "Estados claros, processos acompanhados e uma experiência pensada para o dia a dia do teu negócio." },
  { number: "03", title: "Cresce ao teu ritmo", text: "Compra uma licença permanente e ativa a tua conta automaticamente após a confirmação do pagamento." },
];
const steps = [
  ["01", "Criar conta", "Regista a tua empresa e confirma o endereço de email."],
  ["02", "Conhecer a plataforma", "Explora o painel DEMO e percebe como funciona a operação."],
  ["03", "Escolher um plano", "Seleciona a modalidade adequada e cria a tua reserva."],
  ["04", "Revisão e ativação", "A equipa valida a informação e acompanha os próximos passos."],
];

export default function HomePage() {
  return (
    <main className="shell landing-shell">
      <header className="topbar">
        <Link className="brand" href="/"><span className="brand-mark">m</span><span>MBWAY.PRO</span></Link>
        <nav className="navlinks" aria-label="Navegação principal">
          <a href="#plataforma">Plataforma</a>
          <a href="#planos">Planos</a>
          <a href="#processo">Como funciona</a>
          <Link href="/login">Entrar</Link>
          <Link className="btn btn-primary" href="/register">Criar conta <span>↗</span></Link>
        </nav>
      </header>

      <section className="hero hero-editorial">
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
        <div className="hero-content">
          <span className="eyebrow eyebrow-light">Infraestrutura de pagamentos para negócios</span>
          <p className="hero-kicker">A tua operação merece clareza.</p>
          <h1>Pagamentos em movimento. <em>Negócios no controlo.</em></h1>
          <p className="hero-description">Uma plataforma para gerir a tua conta, acompanhar a operação e preparar o próximo passo do teu negócio — com informação clara em cada etapa.</p>
          <div className="hero-actions">
            <Link className="btn btn-accent" href="/register">Começar agora <span>↗</span></Link>
            <Link className="hero-text-link" href="/login">Já tenho conta <span>→</span></Link>
          </div>
          <div className="hero-footnote"><span className="status-dot" /> Explora a DEMO antes de fazer qualquer reserva.</div>
        </div>
        <div className="hero-index" aria-hidden="true"><span>MBWAY.PRO</span><span>01 / 04</span></div>
      </section>

      <section className="payment-rail" aria-label="Informação sobre métodos de pagamento">
        <span className="payment-rail-label">Ecossistema de pagamentos</span>
        <div className="payment-rail-copy"><span>Métodos de pagamento</span><i /> <small>Disponibilidade sujeita a integração e validação contratual.</small></div>
      </section>

      <section className="section section-editorial" id="plataforma">
        <div className="section-heading">
          <div><span className="eyebrow">Uma plataforma, uma visão</span><h2>Menos dispersão.<br/><em>Mais direção.</em></h2></div>
          <p>O essencial da tua operação, apresentado de forma simples. Compra uma licença permanente, acompanha a conta e liga os providers para processar pagamentos.</p>
        </div>
        <div className="feature-grid feature-editorial-grid">
          {features.map((feature) => <article className="feature-card feature-editorial" key={feature.number}>
            <span className="feature-number">{feature.number}</span><div className="feature-rule" /><h3>{feature.title}</h3><p>{feature.text}</p><span className="feature-arrow">↗</span>
          </article>)}
        </div>
      </section>

      <PricingSection />

      <section className="section process-section" id="processo">
        <div className="section-heading">
          <div><span className="eyebrow">Começa com confiança</span><h2>Do primeiro acesso<br/><em>à ativação.</em></h2></div>
          <p>Regista-te, escolhe o teu plano e recebe acesso permanente assim que o pagamento for confirmado.</p>
        </div>
        <div className="steps steps-editorial">
          {steps.map(([number, title, description]) => <article className="step" key={number}>
            <span className="step-number">{number}</span><h3>{title}</h3><p>{description}</p>
          </article>)}
        </div>
      </section>

      <section className="cta-band cta-editorial">
        <div><span className="eyebrow eyebrow-light">O próximo passo começa aqui</span><h2>Mais clareza para<br/>a tua operação.</h2><p>Cria a tua conta e explora o painel de demonstração.</p></div>
        <Link className="btn btn-accent" href="/register">Conhecer a MBWAY.PRO <span>↗</span></Link>
      </section>

      <footer className="footer footer-editorial"><span>© {new Date().getFullYear()} MBWAY.PRO</span><span>Uma experiência clara para operações de pagamento.</span><Link href="/login">Acesso à conta ↗</Link></footer>
    </main>
  );
}
