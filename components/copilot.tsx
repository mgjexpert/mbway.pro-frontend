"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Icon } from "./ui/icon";
const answers: Record<string, string> = {
  "Como começar?":
    "Cria a tua conta, confirma o email e explora o modo DEMO. A aquisição de uma licença e a ativação dependem do estado confirmado pelo backend e das validações aplicáveis.",
  "Licenças e encomendas":
    "Consulta as tuas licenças e o estado das compras no teu painel. Um comprovativo ou redirecionamento não confirma um pagamento. Usa apenas o estado devolvido pela plataforma.",
  "Integração técnica":
    "As credenciais independentes por licença estão em preparação. O processamento de pagamentos de clientes finais ainda não está disponível nesta fase. Consulta a documentação no painel.",
  "Contactar suporte":
    "O atendimento em tempo real ainda não está ligado nesta versão. Não envies credenciais, documentos ou dados de pagamento. Este guia não cria tickets nem executa operações.",
};
export function Copilot() {
  const [open, setOpen] = useState(false),
    [answer, setAnswer] = useState("");
  const panel = useRef<HTMLDivElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("mbpro:copilot", show);
    return () => window.removeEventListener("mbpro:copilot", show);
  }, []);
  useEffect(() => {
    if (open) panel.current?.focus();
  }, [open]);
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  return (
    <>
      <button
        ref={trigger}
        className="copilot-fab"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mbpro-copilot"
      >
        <Icon name="sparkle" />
        {open ? "Fechar guia" : "Copilot"}
      </button>
      {open && (
        <div
          className="copilot-panel"
          id="mbpro-copilot"
          role="dialog"
          aria-labelledby="copilot-title"
          tabIndex={-1}
          ref={panel}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
        >
          <header>
            <div>
              <span className="eyebrow">Guia da plataforma</span>
              <h2 id="copilot-title">MB-Pro Copilot</h2>
            </div>
            <button
              className="icon-button"
              onClick={close}
              aria-label="Fechar Copilot"
            >
              <Icon name="close" />
            </button>
          </header>
          <p>Clareza em cada etapa.</p>
          <p className="muted">
            Respostas informativas. A integração de IA e o atendimento estão em
            preparação; este guia não executa operações.
          </p>
          <div className="copilot-topics">
            {Object.keys(answers).map((topic) => (
              <button key={topic} onClick={() => setAnswer(answers[topic])}>
                {topic}
                <Icon name="chevron" size={15} />
              </button>
            ))}
          </div>
          {answer && (
            <p className="copilot-answer" role="status">
              {answer}
            </p>
          )}
          <Link href="/dashboard/support" className="text-link" onClick={close}>
            Centro de apoio <Icon name="arrow" size={15} />
          </Link>
        </div>
      )}
    </>
  );
}
export function OpenCopilot({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      className={className}
      onClick={() => window.dispatchEvent(new Event("mbpro:copilot"))}
    >
      {children}
    </button>
  );
}
