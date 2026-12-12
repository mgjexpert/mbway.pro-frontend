# Testes da Final Release 001

A validação do frontend publicado em `c95f840` incluiu build Next.js 15.5.29, TypeScript, auditoria npm de produção sem alertas e 36 testes Playwright. O teste de checkout confirmou que o código PIX deixa de aparecer depois da confirmação e que a confirmação financeira não implica ativação da conta. O teste [de sessão](../qa/session-proxy.mjs) usou o proxy HTTP real com backend sintético, validando cookies seguros, expiração, logout e ausência de tokens no JSON do login.

O frontend foi testado em 1920×1080, 1440×900, 1280×720, 768×1024 e 390×844. A comparação visual usa a referência mostrada na conversa e capturas reais. Os ficheiros originais continuam necessários para comparação de píxeis. Consulta o [relatório DESIGN-003](design/DESIGN-003-REPORT.md) e as [capturas](design/evidence/design-003/).

| Área | Evidência |
|---|---|
| Frontend publicado | [PR #5](https://github.com/mgjexpert/mbway.pro-frontend/pull/5) · [CI](https://github.com/mgjexpert/mbway.pro-frontend/actions/runs/48942513803) · [Smoke dos domínios](https://github.com/mgjexpert/mbway.pro-frontend/actions/runs/48942513828) |
| Backend atual | 12 testes, typecheck e build locais |
| Correções de callback e PIX | 18 testes locais e CI, incluindo valor, moeda, referência, estado não verificado e preservação dos parâmetros. [PR #6](https://github.com/mgjexpert/mbway.pro-backend/pull/6) |
| Phase 1 | 16 testes Node na revisão original, suíte PostgreSQL 17 descartável e cenário Playwright A+A+B com respostas sintéticas. [Backend #5](https://github.com/mgjexpert/mbway.pro-backend/pull/5) · [Frontend #6](https://github.com/mgjexpert/mbway.pro-frontend/pull/6) |
| Migrations completas | Reprodução descartável bloqueada em `0005`. A view espera `pricing_campaigns.promotional_price_eur`, que em `0003` pertence a `pricing_campaign_items`. Este teste não representa drift confirmado da produção. |

O build Next.js executou a verificação de tipos e lint conforme a configuração existente. O projeto não tem um comando de lint autónomo. Os testes não criaram cobranças, contas reais ou transferências. A entrega não inclui teste real de email, recuperação de palavra-passe, integração de pagamentos ou verificação do backup Supabase.
