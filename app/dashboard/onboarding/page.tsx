import { InfoPage } from "@/components/info-page";
export default function Page() {
  return (
    <InfoPage
      {...{
        eyebrow: "O teu próximo passo",
        title: "Onboarding, com clareza.",
        description:
          "Conhece as etapas para preparar a tua conta MBWAY.PRO. O estado oficial é sempre o devolvido pela plataforma.",
        notice:
          "Este percurso é informativo. Não confirma verificações, pagamentos ou ativação e não recolhe documentação.",
        sections: [
          {
            icon: "document",
            title: "1. Cria e verifica a conta",
            body: "Regista os teus dados e segue as instruções de confirmação enviadas para o teu email. Completa os dados necessários no processo autorizado.",
            href: "/register",
            action: "Criar conta",
          },
          {
            icon: "grid",
            title: "2. Explora a DEMO",
            body: "Conhece a experiência antes de adquirir uma licença. Os dados de demonstração estão isolados e identificados.",
            href: "/demo",
            action: "Explorar demonstração",
          },
          {
            icon: "layers",
            title: "3. Escolhe a licença",
            body: "Consulta o catálogo atualizado. O total e as condições da encomenda são devolvidos pelo servidor.",
            href: "/dashboard/reservations",
            action: "Consultar catálogo",
          },
          {
            icon: "shield",
            title: "4. Acompanha a validação",
            body: "A confirmação financeira e as validações aplicáveis determinam a disponibilidade da conta. Um redirecionamento ou comprovativo não é confirmação de pagamento.",
            href: "/dashboard/licenses",
            action: "As minhas licenças",
          },
        ],
      }}
    />
  );
}
