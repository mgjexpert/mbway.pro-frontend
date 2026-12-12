# DESIGN-002 — Relatório de implementação e validação

Data: 11 de dezembro de 2026. Branch: `feat/mbpro-visual-experience`. Base inspecionada: `91da80f` (branch local inicial `work`, sem alterações). Não se substituiu o trabalho funcional nem se alterou o backend.

## Resultado e limites da entrega

A proposta visual está implementada para revisão local. **A missão ainda não está concluída na íntegra**: faltam importar os binários dos logótipos autorizados, comparar automaticamente com o ficheiro original da maquete e produzir o preview Vercel autenticado. Não foi publicado em produção.

A imagem visível na conversa foi usada para reproduzir a hierarquia: header branco com lockup, hero mint em duas colunas, destaque verde, dashboard inclinado, malha luminosa, sazonalidade Christmas, Copilot, faixa de métodos, onboarding e princípios institucionais. Foi feita revisão visual das capturas reais desktop e mobile e uma segunda passagem para compactar a composição desktop.

| Aspeto | Implementação / diferença por resolver |
| --- | --- |
| Composição | Header, hero, dashboard, Copilot e onboarding em React/HTML; sem screenshot de página como implementação. |
| Paleta / tipografia | Branco, mint e esmeralda; Manrope/DM Sans locais. Correspondência ótica, sem alegar identidade exata da fonte da imagem. |
| Dashboard do hero | Layout composto de licenças, passe de licenciamento, onboarding e barras SVG/CSS. Marcado DEMO; sem reproduzir saldo, IBAN ou cartão bancário inventados da imagem. |
| Decoração sazonal | Ramo, presente, laço e pontos originais em SVG/CSS. Simplificados em relação à arte fotorrealista da referência. |
| Texto e promessas | Adaptados às restrições da missão: sem licenças “oficiais”, PCI DSS, garantias de disponibilidade ou métodos comerciais não confirmados. |
| Marcas de pagamento | Área informativa provisória. Ficheiros fornecidos não acessíveis no disco; não se redesenharam marcas. Esta diferença impede aprovação de fidelidade final. |
| Responsividade | Capturas reais 1920×1080, 1440×900, 1280×720, tablet 768×1024 e mobile 390×844. Sem overflow horizontal da landing. |
| Diff com maquete | Não executado: falta o ficheiro binário original. Não foi inventada uma percentagem de fidelidade. As imagens atuais não foram aprovadas como baseline. |

## Verificações

- `npm run typecheck -- --incremental false`: passou.
- `NEXT_TELEMETRY_DISABLED=1 npm run build`: passou, 38 páginas geradas, sem o aviso CSS anterior de align-items:end.
- Suite `qa/design-002.spec.cjs`: 12 testes, 12 passaram na execução consolidada; nenhum skip.
- Regras automáticas WCAG 2 A/AA e WCAG 2.1 AA via axe: zero violações detetadas na landing em cada uma das cinco resoluções. Isto não constitui certificação de acessibilidade integral de toda a aplicação.
- Cinco tamanhos: composição, heading, estado de catálogo indisponível, screenshots full-page e viewport, navegação para demonstração, ausência de erros JavaScript e ausência de overflow horizontal.
- Menu mobile e guia Copilot: abertura, seleção de tópico, estado informativo, Escape e restituição de foco.
- Login/registo: pedidos interceptados apenas no teste, payloads preservados, erro de login e confirmação de email renderizados. Não foi criada conta real.
- Merchant: fixture sintética DEMO e fixture PAID_PENDING_REVIEW. A conta pendente não é apresentada como licença comercial ativa.
- Checkout: fixture sintética com total do servidor, payload original preservado, polling em PENDING e nenhuma mensagem de ativação; nenhum pedido financeiro real.
- Admin: resposta 403 sintética mantém erro e não apresenta botão de confirmação de recebimento.
- Rotas informativas: onboarding, orders, releases, destinations, developers e support carregam com heading e estados honestos.
- Movimento: prefers-reduced-motion desliga a grelha; modo normal ativa a animação.
- Sazonalidade: datas limite do calendário, quatro overrides, intensidade subtle, visibilidade de adereços e screenshots dos quatro temas.

As duas primeiras tentativas de QA não são validações finais: uma atingiu o servidor antigo em cache; outra expôs um seletor ambíguo entre o alerta do formulário e o anunciador Next.js. O servidor foi reiniciado com o build correto e o seletor passou a localizar o alerta do formulário. O relatório consolidado usa a execução atual.

## Evidências no ambiente

Diretório: `/workspace/mbway-visual-tools/design-002/`.

- `landing-desktop1920.png`, `landing-desktop1440.png`, `landing-desktop1280.png`, `landing-tablet.png`, `landing-mobile.png`.
- `viewport-*.png`: captura exata das cinco resoluções.
- `login.png`, `register.png`, `dashboard-DEMO.png`, `dashboard-PAID_PENDING_REVIEW.png`, `checkout-pending.png`, `admin-denied.png`.
- `theme-standard.png`, `theme-christmas.png`, `theme-new-year.png`, `theme-product-launch.png`.
- `axe-*.json`: resultados por viewport.
- `report/index.html`: relatório HTML Playwright; traces apenas em falhas.

Os testes estão versionados em `qa/`. Artefactos e ferramentas são mantidos fora do checkout para não adicionar dependências de teste ao bundle ou imagens volumosas ao Git. O procedimento é documentado em DESIGN-SYSTEM.md.

## Escopo funcional e pendências externas

Backend financeiro, Supabase migrations, secrets, APIs, sessão e lógica de ativação não foram alterados. Os 12 testes backend tinham passado no onboarding; não foram apresentados como nova prova de integração real desta missão. Supabase permanece sem configuração: catálogo real, autenticação, estados de compra e autorização em ambiente integrado continuam por validar.

Acesso Vercel não está disponível nesta sessão: plugin ausente, CLI não previamente instalada, nenhum binding VERCEL_TOKEN/NOW_TOKEN nem projeto local autenticado detetado. Não se pediu nem imprimiu um token, e não se tentou publicar. O destino indicado pela missão foi registado, mas não se alegou que existe um preview novo. É necessário disponibilizar a integração Vercel autenticada para executar o deployment de preview da branch; produção continua bloqueada até aprovação visual e funcional explícita.

Os recursos visuais anexados estão visíveis no chat, mas os seus bytes/IDs de download não foram disponibilizados à máquina. Foi solicitado um URL de download dos originais. Quando disponível: importar sem alterar cores/proporções, guardar proveniência, completar a faixa de marcas com estado de homologação, alinhar o viewport da maquete e executar diff real; só depois propor aprovação de fidelidade final.
