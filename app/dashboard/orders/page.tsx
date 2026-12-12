import { InfoPage } from "@/components/info-page";
export default function Page() {
  return (
    <InfoPage
      {...{
        eyebrow: "Aquisição de licenças",
        title: "As tuas encomendas.",
        description:
          "Acompanha uma compra a partir do checkout que a originou.",
        notice:
          "O histórico agregado de encomendas ainda não tem um contrato de leitura disponível nesta versão. Não são apresentados dados inventados.",
        sections: [
          {
            icon: "layers",
            title: "Catálogo e checkout",
            body: "Escolhe uma licença no catálogo atual. Os estados pending, paid, failed e expired são determinados pelo backend.",
            href: "/dashboard/reservations",
            action: "Consultar catálogo",
          },
          {
            icon: "shield",
            title: "Confirmação de pagamento",
            body: "O checkout consulta o estado da encomenda. A licença apenas pode ser apresentada após confirmação do servidor.",
            href: "/dashboard/licenses",
            action: "Consultar licenças",
          },
        ],
      }}
    />
  );
}
