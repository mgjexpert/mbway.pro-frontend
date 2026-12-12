# MB-Pro — Design System / DESIGN-002

Esta implementação usa a maquete enviada pelo fundador como autoridade visual. Alterações de texto e dados respeitam as restrições da própria missão: sem saldos, cartões bancários, certificações ou disponibilidade comercial inventados. Os dez logótipos autorizados foram recebidos em ZIP e importados sem alterar os bytes. A maquete original continua pendente para comparação automatizada.

## Fundação

Next.js 15 App Router, React 19, TypeScript strict. Sem novo framework UI, runtime de animação ou biblioteca de gráficos. O backend, contratos API, cookies, autorização, migrations e lógica de ativação não foram alterados. Alterações merchant no checkout são apenas texto, para não expor a identidade upstream; formulários, polling e payloads permanecem iguais.

`app/mbpro.css` define o sistema novo sobre as classes existentes. Cores: ink #102a30, muted #52676c, emerald #007c64, deep green #005642, mint #e2f7f0, background #f6faf9, border #dbe8e5. Painéis têm raio 14–20px, bordas discretas e sombras difusas. Botões têm raio 9px e foco visível de 3px. Espaçamentos principais: 8, 12, 16, 24, 32 e 40px.

Tipografia: DM Sans variável para texto, Manrope variável para títulos. Fontes WOFF2 locais em `public/fonts`, servidas sem Google Fonts e sem dependência npm no runtime. Pesos são usados para hierarquia, sem imagens de texto. Licenças OFL incluídas. A marca SVG usa Arial como família genérica para permitir edição vetorial; converter texto em curvas é uma etapa de arte-final futura.

## Identidade

A proposta MB-Pro é um monograma geométrico próprio e wordmark. Não reutiliza ou redesenha o logótipo MB WAY. A identidade MBWAY.PRO permanece explícita no lockup, navegação, cópia e rodapé.

Variantes: `public/brand/mbpro-horizontal.svg`, `mbpro-compact.svg`, `mbpro-monochrome.svg`, `mbpro-dark.svg`, `mbpro-light.svg`, `favicon.svg`. São propostas para aprovação visual, não uma nova marca já publicada.

## Componentes

- `Brand`: identidade e link de início.
- `SiteHeader`: navegação desktop/mobile sem links decorativos mortos.
- `LivingGrid`: grelha CSS com perspectiva, onze fluxos SVG e 22 pontos luminosos decorativos; sem WebGL/canvas/dependência externa.
- `PaymentBrandRail`: dez logótipos originais, dimensões intrínsecas, sem filtros/crop, ordem MB WAY antes de Multibanco e estado explícito de homologação.
- `DashboardPreview`: composição React real, com licenças, gráfico e progresso explicitamente ilustrativos. Não usa screenshot de página nem saldos/cartões bancários.
- `SeasonalDecor`: ramo, presente e laço SVG/CSS originais, sem imagens de marcas.
- `WorkspaceShell`: identidade comum às rotas merchant/admin. Navegação mobile horizontal acessível, sem esconder as funcionalidades numa sidebar ausente.
- `InfoPage`: estados informativos para funcionalidades sem API. Não contém formulários financeiros simulados.
- `Copilot`: guia informativo não modal, tópicos locais, foco inicial e Escape com restituição de foco. Não envia mensagens, usa LLM, consulta dados da conta nem executa ações financeiras. A integração real depende de contrato autorizado futuro.
- `app/dashboard/loading.tsx`: skeleton; transição leve nas páginas de trabalho.

## Estados e segurança de conteúdo

As rotas existentes de checkout, licenças, transações, API Keys e admin mantêm os handlers originais. Os estados de conta mostrados no overview vêm da resposta `/api/me`; uma conta não-DEMO não é presumida ACTIVE. O guia público `/demo` é puramente ilustrativo e não cria sessão ou conta real.

Onboarding, encomendas agregadas, liberações, destinos, developers e suporte ganharam superfícies visuais. Quando faltam APIs, estas dizem “em preparação” e não permitem submissões fictícias. Nenhuma gestão de providers é introduzida no merchant.

## Movimento e acessibilidade

Animações CSS: grelha 24s, fluxos 12s, pontos 6s, barras com entrada 0.8s e transições 0.18–0.3s. `prefers-reduced-motion` desativa todas as animações e transições sem esconder conteúdo. Pontos, malha e decorações são `aria-hidden`. Ícones de UI são SVG locais; controlos têm rótulos e foco visível. O menu mobile usa `aria-expanded`, os erros dos formulários mantêm `role=alert` e o Copilot distingue informação de ação.

O dashboard em miniatura é uma composição ilustrativa; a sua microtipografia não substitui o dashboard de uso real. Em mobile ele é reduzido como pré-visualização; as páginas de trabalho mantêm texto de leitura e navegação próprios.

## Temas sazonais

`lib/season.ts` lê apenas configuração visual do servidor:

- `MBPRO_VISUAL_THEME=standard|christmas|new-year|product-launch|auto`.
- `MBPRO_VISUAL_INTENSITY=subtle|balanced|festive`.
- Default desta proposta: christmas / balanced, para reproduzir a maquete.
- Auto: Christmas 1–26 dezembro; New Year 27 dezembro–7 janeiro; Standard nos restantes dias. Datas UTC. Product Launch é ativado explicitamente.
- A landing revalida de hora em hora para permitir a mudança de calendário. Configurações de build/env exigem reconstrução conforme o host.

O tema altera só apresentação. Não controla preço, processamento, autorização, ativação, ordem ou resultado de pagamentos. Os temas Standard e Product Launch removem adereços natalícios. New Year remove ramo/presente e ajusta a paleta. Intensidade não altera informação funcional.

## Execução e QA

Instalação e build normais: `npm install --package-lock=false`, `npm run typecheck -- --incremental false`, `NEXT_TELEMETRY_DISABLED=1 npm run build`. Não foi criado lockfile porque o repositório não tinha um e esta missão não muda a política de dependências. A aplicação deve receber `MBWAY_BACKEND_URL` no servidor.

No ambiente preparado, as ferramentas QA estão isoladas em `/workspace/mbway-visual-tools`. Executar:

```sh
NODE_PATH=/workspace/mbway-visual-tools/node_modules \
  /workspace/mbway-visual-tools/node_modules/.bin/playwright test \
  --config qa/playwright.config.cjs
```

Num checkout fora deste ambiente, instalar numa pasta QA externa `@playwright/test@1.66.0` e `@axe-core/playwright@4.14.1`, apontar NODE_PATH para esse node_modules e ajustar o caminho do Chromium e saída na configuração. Não é necessário adicionar dependências ao bundle da aplicação.

Ver `TEST-REPORT.md` para resultados e limitações. A comparação quantitativa com a maquete aguarda o ficheiro original. Nunca aprovar screenshots atuais automaticamente como baseline.
