import { InfoPage } from "@/components/info-page";
export default function Page() {
  return (
    <InfoPage
      {...{
        eyebrow: "Configuração financeira",
        title: "Destinos dos fundos.",
        description:
          "Uma visão dos destinos previstos para a operação, sem recolha de dados sensíveis nesta versão.",
        notice:
          "Em preparação. O serviço de gestão de destinos não está ligado. Nenhuma alteração ou transferência é executada.",
        sections: [
          {
            icon: "wallet",
            title: "PIX e IBAN",
            body: "Quando homologado, o registo incluirá beneficiário e destino, com valores sensíveis mascarados após gravação. Uma conta virtual de licenciamento não é uma conta bancária.",
          },
          {
            icon: "shield",
            title: "Ativos digitais",
            body: "Rede, ativo e endereço precisam de validação antes de qualquer operação. Um erro de rede pode causar perda irreversível. Não introduzas endereços ou credenciais nesta demonstração.",
          },
        ],
      }}
    />
  );
}
