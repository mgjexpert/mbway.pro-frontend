# DESIGN-002 — Relatório de implementação e validação

Data: 11 de dezembro de 2026. Branch: `feat/mbpro-visual-experience`. Base inspecionada: `91da80f` (branch local inicial `work`, sem alterações). Não se substituiu o trabalho funcional nem se alterou o backend.

## Resultado e limites da entrega inicial

Estado histórico da entrega inicial, anterior ao deployment autorizado: a proposta visual estava implementada para revisão local. **A missão ainda não está concluída na íntegra**: falta comparar automaticamente com o ficheiro original da maquete e produzir o preview Vercel autenticado. Os dez logótipos foram entretanto recebidos em ZIP e integrados. Não foi publicado em produção.

A imagem visível na conversa foi usada para reproduzir a hierarquia: header branco com lockup, hero mint em duas colunas, destaque verde, dashboard inclinado, malha luminosa, sazonalidade Christmas, Copilot, faixa de métodos, onboarding e princípios institucionais. Foi feita revisão visual das capturas reais desktop e mobile e uma segunda passagem para compactar a composição desktop.

| Aspeto | Implementação / diferença por resolver |
| --- | --- |
| Composição | Header, hero, dashboard, Copilot e onboarding em React/HTML; sem screenshot de página como implementação. |
| Paleta / tipografia | Branco, mint e esmeralda; Manrope/DM Sans locais. Correspondência ótica, sem alegar identidade exata da fonte da imagem. |
| Dashboard do hero | Layout composto de licenças, passe de licenciamento, onboarding e barras SVG/CSS. Marcado DEMO; sem reproduzir saldo, IBAN ou cartão bancário inventados da imagem. |
| Decoração sazonal | Ramo, presente, laço e pontos originais em SVG/CSS. Simplificados em relação à arte fotorrealista da referência. |
| Texto e promessas | Adaptados às restrições da missão: sem licenças “oficiais”, PCI DSS, garantias de disponibilidade ou métodos comerciais não confirmados. |
| Marcas de pagamento | Dez logótipos originais fornecidos em ZIP, sem alterações nos bytes, numa faixa responsiva. Disponibilidade comercial continua sujeita a homologação. |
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

## Atualização — recursos de pagamento recebidos

- Os dez ficheiros do ZIP foram copiados sem recodificação; comparação binária e SHA-256 confirmam 10/10 idênticos aos originais.
- A suite de 12 testes foi reexecutada após integração. Nas cinco resoluções, confirma as dez imagens carregadas, ordem MB WAY/Multibanco, proporção intrínseca, object-fit:contain, ausência de filtros e mensagem de homologação.
- Novas capturas `payment-rail-desktop1920.png`, `payment-rail-desktop1440.png`, `payment-rail-desktop1280.png`, `payment-rail-tablet.png` e `payment-rail-mobile.png`. As capturas anteriores à importação ficam em `before-payment-assets/` para comparação de progresso; não são a maquete aprovada.
- Revisão visual das faixas desktop e mobile concluída. O ZIP não contém a maquete; o diff quantitativo com a referência e o preview Vercel continuam pendentes.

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

O ZIP Asset_MeiosDePagamento.zip resolveu o acesso aos dez logótipos: importados com bytes preservados, dimensões e hashes documentados em public/brands/payments/manifest.json. A maquete não está no ZIP e continua necessária para alinhar o viewport de referência e executar o diff real. A aprovação de fidelidade final permanece pendente.

## Atualização — produção e refinamento de autenticação

A restrição de publicação indicada na entrega inicial foi posteriormente levantada pelo utilizador. O release `269b414093542e1ce6188162d583e7ab10f3e5f8` foi enviado para `main`, com CI GitHub e Vercel concluídos com sucesso. Acesso HTTP direto ao domínio continua limitado pela política de rede do ambiente; não se confunde o estado do deployment com uma inspeção real do domínio.

O refinamento seguinte substitui a identidade partilhada e as seis variantes SVG, e adiciona os cenários originais animados em `/login` e `/register`. Nenhuma dependência runtime foi adicionada. Backend, autenticação e contratos financeiros permanecem iguais.

Validação local: build de produção e TypeScript passaram; suite consolidada com 19 testes passou, incluindo os 12 testes anteriores e sete de autenticação visual/movimento. Axe não detetou violações nas seis combinações de autenticação. Inspeção visual manual de login desktop/mobile e registo wide concluída; a sobreposição do Copilot mobile foi identificada e corrigida, com teste de geometria. Os testes de formulários continuam a intercetar pedidos sintéticos; não representam uma autenticação real contra produção.

Capturas do refinamento em `/workspace/mbway-visual-tools/auth-refinement/`: `login-desktop.png`, `login-wide.png`, `login-mobile.png`, `register-desktop.png`, `register-wide.png`, `register-mobile.png` e relatórios `axe-*.json`. A inspiração fornecida é uma direção visual, não uma referência para igualdade de píxeis.
