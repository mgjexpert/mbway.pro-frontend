# MBWAY.PRO — Final Release 001

A release segura do frontend foi publicada no merge `c95f840`. Inclui DESIGN-003, Next.js 15.5.29 com dependências corrigidas, checkout que retira as instruções PIX após estado terminal e um workflow de verificação pública.

- [PR de produção](https://github.com/mgjexpert/mbway.pro-frontend/pull/5)
- [Deployment Vercel](https://vercel.com/mgj-expert/mbway-pro/Grb9aTw61WLfserXbtPgPwiKCw5A)
- [Smoke em produção](https://github.com/mgjexpert/mbway.pro-frontend/actions/runs/48942513828)
- [Testes e evidências](TEST-REPORT.md)
- [Deployment e rollback](DEPLOYMENT-AND-ROLLBACK.md)

## Estado das entregas

| Área | Estado |
|---|---|
| Marca, landing, autenticação progressiva, dashboard, guia Copilot e temas | Frontend publicado com DESIGN-003. Copilot usa orientação contextual local. |
| Catálogo, login, registo e proteção de rotas privadas | Smoke público validado. Os endpoints de sessão e admin devolvem 401 sem sessão. A integração completa de autenticação foi exercitada com backend sintético e depende de contas e email de staging para validação externa. |
| Checkout PIX atual | Frontend compatível com o contrato existente. O backend de produção não foi alterado neste recorte. |
| Verificação da API | O catálogo responde em `api.mbway.pro`. As rotas de saúde devolvem 404. É necessário confirmar o projeto, domínio, rewrites e proteção no Vercel. |
| Correção de callbacks e verificação financeira | [Backend #6](https://github.com/mgjexpert/mbway.pro-backend/pull/6) passa nos testes locais e CI. A confirmação usa centavos exatos, moeda e referência. O PR continua em revisão até validar a API pública e o contrato do fornecedor. |
| Multi-licença e chaves por licença | Código reconciliado em [Frontend #6](https://github.com/mgjexpert/mbway.pro-frontend/pull/6), [Backend #5](https://github.com/mgjexpert/mbway.pro-backend/pull/5) e [Backend #7](https://github.com/mgjexpert/mbway.pro-backend/pull/7). Suítes sintéticas passaram. A migration candidata e `MBWAY_LICENSE_ENGINE_V2` continuam fora de produção. |
| IBAN, USDT, destinos, previsões e batches | As páginas informativas continuam a indicar a disponibilidade real. A ativação depende de destinos verificados, prova financeira independente, dados de liquidação e teste de isolamento. Nenhuma transferência automática foi implementada. |
| XPAY | Os três repositórios foram consultados. O código confirma Checkout com chave por Store, valores em unidades menores, webhooks HMAC e APIs de finanças. A propriedade das Stores, credenciais, entrega de eventos e dados de liquidação não foram verificadas num ambiente autorizado. O processamento de clientes continua indisponível. |
| Password reset e notificações | Dependem de contratos e configurações de ambiente ainda não verificados. A interface não anuncia OAuth ou recuperação por email como disponíveis. |

## Acessos e risco residual

O ambiente tem GitHub e a integração Git→Vercel. Não dispõe de credenciais ligadas às configurações Vercel ou Supabase, nem de acesso direto permitido aos domínios. Os jobs remotos confirmaram as respostas públicas. O Vercel Preview responde com redirecionamento de proteção para pedidos anónimos, e a inspeção visual usou o build local.

As skills instaladas no Windows não estavam no workspace Linux. Foram usados os recursos disponíveis, Cloud Runtime, Playwright, axe, PostgreSQL em Docker e GitHub CI. Os logótipos autorizados de meios de pagamento foram preservados.

O próximo gate financeiro é reconciliar o histórico Supabase, corrigir a diferença de schema numa cópia isolada, validar restauração de backup e executar a jornada de staging com credenciais homologadas. O teste desta sessão não reproduziu uma base de produção nem chamou APIs financeiras reais.
