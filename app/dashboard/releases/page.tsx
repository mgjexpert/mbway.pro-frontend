import { InfoPage } from "@/components/info-page";
export default function Page() {
  return (
    <InfoPage
      {...{
        eyebrow: "Operação financeira",
        title: "Liberações previstas.",
        description:
          "Uma previsão de liberação é diferente de fundos reconciliados ou de um pagamento efetuado.",
        notice:
          "Em preparação. Não existem previsões disponíveis através de um contrato API homologado nesta versão.",
        sections: [
          {
            icon: "clock",
            title: "Previsão e confirmação",
            body: "Datas, montantes, taxas e valores líquidos serão apresentados apenas quando devolvidos pela operação reconciliada. Não existe garantia de prazo nesta página.",
          },
          {
            icon: "shield",
            title: "Controlo operacional",
            body: "Esta área não cria, aprova ou executa transferências. Os lotes de pagamento permanecem sob controlo administrativo autorizado.",
          },
        ],
      }}
    />
  );
}
