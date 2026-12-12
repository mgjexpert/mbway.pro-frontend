import Link from "next/link";
import { Brand } from "@/components/brand";
import { DashboardPreview } from "@/components/dashboard-preview";
import { OpenCopilot } from "@/components/copilot";
import { Icon } from "@/components/ui/icon";
export default function DemoPage() {
  return (
    <main className="demo-page">
      <header>
        <Brand />
        <Link className="btn btn-outline" href="/">
          Voltar ao início
        </Link>
      </header>
      <section>
        <span className="demo-pill">
          DEMO · Dados exclusivamente ilustrativos
        </span>
        <h1>
          O teu próximo passo,
          <br />
          num só espaço.
        </h1>
        <p className="muted">
          Explora uma pré-visualização do dashboard. Não existem saldos, cartões
          ou movimentos reais nesta demonstração.
        </p>
        <DashboardPreview />
        <div className="hero-ctas">
          <Link className="btn btn-primary" href="/register">
            Criar conta DEMO <Icon name="arrow" size={18} />
          </Link>
          <OpenCopilot className="btn btn-outline">
            Conhecer a plataforma
          </OpenCopilot>
        </div>
      </section>
    </main>
  );
}
