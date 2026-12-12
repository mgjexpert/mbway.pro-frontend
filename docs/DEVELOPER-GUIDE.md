# Guia de integração MBWAY.PRO

O site público serve o catálogo através de `GET https://mbway.pro/api/plans`. A API também disponibiliza `GET https://api.mbway.pro/api/plans`. Usa o preço devolvido pelo servidor como referência, com gestão de indisponibilidade temporária.

A área de Developers apresenta as capacidades da conta. A emissão de novas credenciais de produção e a API de criação de pagamentos de clientes estão desativadas. Não construas uma integração contra endpoints internos do dashboard, cookies de sessão ou dados de demonstração.

Quando uma integração real for homologada, guarda as credenciais exclusivamente no teu servidor, valida moedas e valores de acordo com o contrato publicado e faz reconciliação pelo estado oficial. Para dúvidas sobre licenciamento, usa o [Guia MBWAY.PRO](MERCHANT-GUIDE.md).
