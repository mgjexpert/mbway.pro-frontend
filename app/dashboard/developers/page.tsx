import { InfoPage } from "@/components/info-page";
export default function Page() {
  return (
    <InfoPage
      {...{
        eyebrow: "Developers",
        title: "Integra com confiança.",
        description:
          "Prepara a integração com as fronteiras públicas da MBWAY.PRO.",
        notice:
          "O processamento de clientes finais e as credenciais independentes por licença estão em preparação. Esta página não anuncia APIs ainda não homologadas.",
        sections: [
          {
            icon: "code",
            title: "Credenciais por licença",
            body: "As chaves de conta são independentes e limitadas ao âmbito da licença. Nunca coloques credenciais secretas no frontend, no código público ou em mensagens de suporte.",
            href: "/dashboard/api-keys",
            action: "Consultar chaves",
          },
          {
            icon: "document",
            title: "Contrato e estados",
            body: "URLs, autenticação, idempotência, eventos e limites devem ser obtidos da documentação homologada antes da integração. Não uses endpoints ou exemplos inferidos de uma maquete.",
          },
          {
            icon: "shield",
            title: "Confirmação no servidor",
            body: "Um redirect, estado local ou comprovativo nunca substitui a verificação do pagamento. Trata erros e estados pendentes de forma explícita.",
          },
          {
            icon: "support",
            title: "Apoio à integração",
            body: "Consulta o guia da plataforma para preparar o próximo passo. O atendimento em tempo real ainda está em preparação.",
            href: "/dashboard/support",
            action: "Centro de apoio",
          },
        ],
      }}
    />
  );
}
