import Link from "next/link";
import PricingSection from "./pricing-section";

const features = [
  { icon: "↗", title: "Uma integração clara", text: "Uma experiência consistente para o teu negócio, sem complexidade operacional desnecessária." },
  { icon: "◎", title: "Visibilidade operacional", text: "Acompanha atividade, estados e informação essencial num único espaço." },
  { icon: "⌘", title: "Preparado para crescer", text: "Uma plataforma pensada para evoluir com as necessidades e o volume do teu negócio." },
];

const steps = [
  ["01", "Criar conta", "Regista-te e confirma o teu endereço de email."],
  ["02", "Explorar a DEMO", "Conhece o painel e a experiência antes de reservar."],
  ["03", "Escolher um plano", "Seleciona a modalidade adequada à tua operação."],
  ["04", "Revisão e ativação", "Conclui o onboarding e aguarda a validação operacional."],
];

export default function HomePage() {
  return (
    <main className="shell">
      <header className="topbar">
        <Link className="brand" href="/"><span className="brand-mark">m</span> MBWAY.PRO</Link>
        <nav className="navlinks">
          <a href="#plataforma">Plataforma</a>\n          <a href="#planos">Planos</a>
          <a href="#processo">Como funciona</a>
          <Link href="/login">Entrar</Link>
          <Link className="btn btn-primary" href="/register">Criar conta <span>↗</span></Link>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">Infraestrutura de pagamentos para negócios</span>
          <h1>Os pagamentos do teu negócio. Mais simples.</h1>
          <p>Uma plataforma para acompanhar a tua operação de pagamentos, gerir a tua conta e crescer com mais clareza e controlo.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/register">Começar gratuitamente <span>↗</span></Link>
            <Link className="btn btn-light" href="/login">Já tenho conta</Link>
          </div>
          <div className="hero-note">Acesso DEMO disponível antes de qualquer reserva. Sem compromisso.</div>
        </div>
      </section>

      <section className="section" id="plataforma">
        <div className="section-heading">
          <div><span className="eyebrow">Uma plataforma, uma visão</span><h2>Menos dispersão.<br/>Mais controlo.</h2></div>
          <p>Uma experiência única para o comerciante. A complexidade de integração e operação fica do lado da plataforma.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => <article className="feature-card" key={feature.title}>
            <div className="feature-icon">{feature.icon}</div><h3>{feature.title}</h3><p>{feature.text}</p>
          </article>)}
        </div>
      </section>

      <PricingSection />\n\n      <section className="section" id="processo">
        <div className="section-heading">
          <div><span className="eyebrow">Começa com confiança</span><h2>Do registo à ativação.</h2></div>
          <p>Conhece primeiro a plataforma. A ativação operacional só acontece depois das verificações necessárias.</p>
        </div>
        <div className="steps">
          {steps.map(([number, title, description]) => <article className="step" key={number}>
            <span className="step-number">{number}</span><h3>{title}</h3><p>{description}</p>
          </article>)}
        </div>
      </section>

      <section className="cta-band">
        <div><h2>Conhece a MBWAY.PRO.</h2><p>Cria a tua conta e explora o painel DEMO.</p></div>
        <Link className="btn btn-light" href="/register">Criar conta <span>↗</span></Link>
      </section>

      <footer className="footer"><span>© {new Date().getFullYear()} MBWAY.PRO</span><span>Uma experiência simples para operações de pagamento.</span></footer>
    </main>
  );
}
