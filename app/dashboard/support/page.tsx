import { InfoPage } from "@/components/info-page";
export default function Page() {
  return (
    <InfoPage
      {...{
        eyebrow: "Estamos no teu percurso",
        title: "Como podemos orientar-te?",
        description:
          "Encontra o próximo passo para a tua conta, licenças e integração.",
        notice:
          "O guia Copilot fornece informação local. Não é um agente de IA ligado a dados da conta e não confirma fundos, ativa licenças ou cria pedidos de suporte.",
        sections: [
          {
            icon: "document",
            title: "Conta e onboarding",
            body: "Começa pelo registo, confirmação do email e exploração da DEMO. A ativação depende da validação oficial da conta.",
            href: "/dashboard/onboarding",
            action: "Ver percurso",
          },
          {
            icon: "layers",
            title: "Licenças e compras",
            body: "Consulta o catálogo e os estados devolvidos pelo backend. Nunca envies chaves, documentos ou códigos de pagamento pelo guia.",
            href: "/dashboard/licenses",
            action: "As minhas licenças",
          },
          {
            icon: "code",
            title: "Documentação técnica",
            body: "Conhece as fronteiras da integração e as funcionalidades ainda em preparação.",
            href: "/dashboard/developers",
            action: "Developers",
          },
          {
            icon: "support",
            title: "Atendimento",
            body: "O canal de atendimento humano em tempo real ainda não está configurado nesta versão. Não há recolha de mensagens nem promessa de resposta automática.",
          },
        ],
      }}
    />
  );
}
