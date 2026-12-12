# DESIGN-003 — implementação e validação

12 de dezembro de 2026. Base `e0cb56a`; branch `feat/design-003-premium`. O trabalho anterior e a landing foram preservados. Destino: pull request e Vercel Preview; não publicar automaticamente em produção.

## Implementado

- Marca de fita M em SVG, assinatura MBWAY.PRO e onze variantes/recursos, incluindo símbolo, ícone e animação.
- Tokens navy/emerald/turquoise/ivory, Inter Tight local com OFL, controlos acessíveis e componentes partilhados.
- Login/registo com globo abstrato, malha viva, placa translúcida e luz controlada. Decoração sazonal discreta ligada à configuração existente; pausa e reduced motion.
- Registo Conta → Empresa → Confirmação, validação, visibilidade da password, preservação de campos ao voltar, resposta de confirmação de email e payload original.
- Dashboard com dados de perfil/licenças, variantes de estado, gráfico apenas DEMO, referências copiáveis, atividades de licenças reais, ações rápidas e erros recuperáveis.
- Sidebar recolhível, pesquisa de navegação, perfil/sessão, guia Copilot expansível com histórico local e sugestões contextuais.

## Verificações

- TypeScript strict: passou.
- Build de produção: passou, 38 páginas; sem novas dependências runtime. First-load JS aproximado: login 112kB, registo 113kB, dashboard 113kB, conforme relatório Next.
- **36 testes Playwright aprovados**, nenhum skip, execução consolidada em 53,2s.
- Login/registo/dashboard: 1920×1080, 1440×900, 1280×720, 768×1024 e 390×844; ausência de overflow horizontal, erros JS e violações axe WCAG 2 A/AA + 2.1 AA nas superfícies auditadas.
- Landing: cinco resoluções e dez imagens de meios de pagamento, ordem, proporção, carregamento e mensagem de homologação.
- Registo: validação de email, palavra-passe visível/oculta, contacto obrigatório, foco por etapa, ida/volta sem perda de campos, nenhum pedido antes da confirmação, payload igual ao contrato e confirmação de email.
- Login: erro contextual com request sintético e contrato email/password preservado.
- DEMO vs PAID_PENDING_REVIEW, ACTIVE e SUSPENDED: dados separados; processamento apenas quando ACTIVE + permissão do servidor; restrição prevalece sobre flag DEMO desatualizada.
- Falha de licenças: `—` em vez de zero inventado; repetir consulta recupera. Erro de perfil permite repetir; 401 vai para login.
- Pesquisa rápida, perfil, sidebar, gráfico com períodos/tooltips por teclado, Copilot com foco/Escape, guia contextual e painel expandido.
- Checkout: pedido e polling sintéticos, permanece PENDING, sem ativação local nem identidade upstream. Nenhum pagamento, criação real de conta ou operação financeira efetuado.
- Temas e reduced motion, incluindo pausa/retoma da paisagem e calendário existente.
- `git diff` confirma que backend, migrations, handlers API, cookies, lib financeira, package.json e configuração de imagens não foram alterados. Logos de pagamento intactos.

As primeiras passagens expuseram um botão sem nome no tablet, corrigido com rótulo explícito, e seletores de teste ambíguos (alert Next.js, controlo de mostrar password, árvore transitória). A execução acima foi feita após as correções. Não se apresentam tentativas falhadas como aprovação.

## Comparação visual

| Área da referência | Implementação revista | Limite consciente |
| --- | --- | --- |
| Fita M, esmeralda/turquesa, assinatura | Vetores próprios com dobras iluminadas, consistentes no site e SVG | Wordmark standalone tem fallback Arial; aplicação usa Inter Tight |
| Auth navy, globo e card claro | Composição tecnológica, paisagem em SVG, formulário sobreposto, adaptação mobile | Globo abstrato sem promessas territoriais; não é pintura raster idêntica |
| Registo por etapas | Três etapas reais com validação e contrato preservado | Sem Google/Microsoft ou recuperação sem integração |
| Quatro indicadores e gráfico | Estrutura reproduzida, com gráficos e períodos interativos exclusivos do DEMO | Sem saldo, percentagem de onboarding ou métricas reais inventadas |
| Timeline/licenças/ações | Registos de licenças reais quando existem, exemplos explícitos em DEMO | Sem referências de contas virtuais inexistentes |
| Copilot lateral | Painel claro, ícone turquesa, bolhas, histórico e sugestões contextuais | Guia local explícito; sem IA operacional ou atendimento simulado |
| Natal/ano novo | Luz dourada e apontamentos facetados configuráveis | Sem árvore/presentes clipart no formulário |

Foram inspecionadas manualmente capturas de desktop/mobile e efetuadas duas passagens de correção de composição, densidade, sidebar e sobreposição do Copilot. A landing mantém a composição anterior e recebe apenas a identidade partilhada. As capturas atuais não são aprovadas automaticamente como baseline.

Os originais das duas maquetes não vieram como ficheiros descarregáveis. O briefing completo e a leitura das imagens estão em `references/`; a comparação foi ótica com as imagens da conversa. **O diff quantitativo e o arquivo dos binários canónicos continuam pendentes**, sem percentagem de fidelidade inventada.

## Evidências e entrega

Capturas selecionadas versionadas em `evidence/design-003/`. Todas as capturas, auditorias e relatório HTML Playwright estão em `/workspace/mbway-visual-tools/design-003/`. `review.html` é uma galeria autónoma para rever desktop/mobile, passos e comparação com o login anterior; essa comparação de evolução não é a maquete canónica.

| Captura | Ficheiro |
| --- | --- |
| Login desktop | `evidence/design-003/login-desktop1440.png` |
| Registo desktop | `evidence/design-003/register-desktop1440.png` |
| Registo mobile | `evidence/design-003/register-mobile.png` |
| Dashboard DEMO | `evidence/design-003/dashboard-desktop1920.png` |
| Copilot | `evidence/design-003/dashboard-copilot.png` |

A integração real com Supabase/produção não é inferida a partir dos testes interceptados. Sem contrato para analytics, notifications, recuperação de password, OAuth, progresso detalhado de onboarding ou IA operacional, essas capacidades não são apresentadas como concluídas. O Preview permite revisão visual; a aprovação final do fundador continua necessária para promover esta missão a produção.
