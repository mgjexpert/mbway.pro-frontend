# MB-Pro — Design System / DESIGN-003

A referência canónica é o board fornecido na missão DESIGN-003. O briefing e a análise ótica estão em `references/`. A landing existente conserva estrutura, conteúdo, meios de pagamento e tema; a marca partilhada evolui em toda a aplicação. Esta entrega fica numa branch visual, PR e Preview, sem publicação automática em produção.

## Identidade

A marca é uma fita M vetorial, com três superfícies sobrepostas, esmeralda nas dobras e turquesa iluminada no topo. Não tem caixa, ponto dourado, símbolos de marca registada ou afiliação com marcas de pagamento. O lockup reúne MB-Pro e a assinatura MBWAY.PRO. `BrandMark` é o símbolo; `Brand` é o link de início com nome acessível. IDs de gradiente usam `useId`, evitando colisões entre instâncias e hidratação.

`public/brand/`: principal, horizontal, compacta, símbolo, dark, light, monocromática, favicon, ícone de aplicação e versão animada. SVG genuíno, sem raster embutido ou referências externas. O wordmark dos ficheiros SVG usa texto vetorial com fallback Arial; a aplicação usa Inter Tight. Para uma arte-final tipográfica totalmente invariável, o texto pode ser convertido em curvas numa revisão de marca posterior.

## Tokens

`app/premium.css` centraliza os tokens `--p-*`. O âmbito de autenticação e workspace evita substituir a composição da landing.

| Token | Valor / uso |
| --- | --- |
| Navy | `#081F2A`, sidebar, fundo tecnológico |
| Deep emerald | `#00564A`, texto e sombras verdes |
| Emerald | `#008B79`, interação principal |
| Turquoise | `#3FD6B3`, luz, fita e gráficos |
| Electric blue | `#3B82F6`, foco e informação |
| Mint | `#E8F7F4`, superfícies de apoio |
| Ivory | `#F8FAF6`, formulários |
| Graphite | `#10262B`, texto |
| Bordas | `#DCE7EB`, 1px |
| Raios | 6–10px controlos, 13–16px cards, 20–26px painéis |
| Espaçamento | 4, 8, 12, 16, 20, 24, 32, 48px |
| Motion | 160ms feedback, 280ms transições, easing `cubic-bezier(.2,.8,.2,1)` |

Inter Tight variável (100–900), WOFF2 latin local, OFL. Manrope/DM Sans locais mantidos na landing. Não há fontes externas no runtime. O pacote Fontsource foi usado apenas para obter o ficheiro e licença, sem adicionar dependência npm.

## Componentes e padrões reutilizáveis

- `Button`: primary/light/ghost, hover, pressed, foco, disabled, busy com spinner e estado success.
- `Field`: input com label, ícone, autocomplete, validação contextual, `aria-invalid`, descrição e alternância da palavra-passe. Selects usam o controlo nativo e os mesmos tokens, sem biblioteca duplicada.
- `Card`, `Badge`, `EmptyState`, `ErrorState`, `Skeleton`, `Progress`, `Toast`: superfícies e estados partilhados. Progress só deve receber percentagens fundamentadas por um contrato; o dashboard não deduz percentagens de onboarding.
- `Dialog`: elemento nativo `dialog`, modal, Escape e foco geridos pelo browser; usado para navegação rápida e perfil/sessão.
- `Tooltip`: dica no hover/foco sobre controlos que já têm nome acessível.
- `SegmentedControl`: seleção de período com `aria-pressed`; não usa `role=tab` porque filtra a mesma série em vez de alternar painéis independentes.
- `WorkspaceShell`: sidebar recolhível no desktop, compacta no tablet e navegação horizontal no mobile; links mantêm rótulos acessíveis. Perfil usa um diálogo acessível em vez de um dropdown ornamental.
- Tabela de licenças com semântica `table/row/cell`, badges, referência copiável e expansão de lista quando existem mais de três registos. Tabelas financeiras existentes mantêm os contratos e recebem os tokens do workspace.
- `OperationChart`: barras interativas, tooltips por rato/teclado e períodos DEMO 7/30/90 dias. Sem biblioteca de gráficos ou valores monetários simulados.

Acessibilidade: foco visível, labels persistentes, controlos sem ícones sem nome, cores AA nas superfícies auditadas, mensagens de erro com alert, histórico do guia com log e progressão de registo com `aria-current=step`.

## Autenticação

`AuthAtmosphere` compõe globo abstrato, grelha esférica, malha ondulante, correntes luminosas e placa translúcida com símbolo. São SVG/CSS originais, sem mapa de cobertura, claims territoriais ou assets da PushinPay. Registo usa passos geométricos iluminados. O formulário claro sobrepõe-se à paisagem; mobile conserva um cabeçalho compacto acima dos campos.

Login preserva `POST /api/auth/login`, payload email/password e destino `/dashboard`. Registo mantém o payload original de `POST /api/auth/signup`: display_name, email, password, company_name, business_type, monthly_volume_band, whatsapp, telegram, operating_countries. Estado apenas em memória; não guarda credenciais em storage. Etapas Conta → Empresa → Confirmação. Não envia pedido até confirmação. Nome/email/palavra-passe são obrigatórios e um contacto WhatsApp ou Telegram é exigido antes de avançar. Regras coincidem com o backend: nome >=2, password 10–128, email válido. Com sessão regressa ao dashboard; sem sessão mostra confirmação de email.

OAuth, recuperação de palavra-passe e “manter sessão” não são apresentados como funcionalidades disponíveis porque não existe contrato confirmado para estas ações. Handlers, cookies e autorização do servidor permanecem iguais.

## Dados do merchant

`MerchantProvider` lê apenas `/api/me` e `/api/licenses/me`, com cancelamento, estado de carga, erro parcial de licenças e repetição real do pedido. 401 encaminha para login. Não adiciona endpoints nem permissões. Os dados não são persistidos no browser.

- DEMO confirmado: exemplos sintéticos e rótulos persistentes; gráfico, referências e timeline explicitamente de demonstração.
- Em validação/onboarding: estado confirmado, próximos passos e licenças reais; sem séries fictícias.
- ACTIVE: contagem de licenças realmente ACTIVE e processamento apenas se `processing_enabled===true`; sem métricas inventadas.
- Suspensa/restrita/rejeitada/encerrada: aviso de acompanhamento prevalece mesmo sobre um sinal DEMO desatualizado; não sugere ativação.
- API de licenças indisponível: mostra `—` e erro recuperável, nunca zero inventado.

Email confirmado vem de `user.email_confirmed`. Não existem dados suficientes para uma percentagem global de onboarding. Eventos reais derivam apenas de `activated_at`; sem datas reais não se fabrica uma timeline. Referências de licenças são diferenciadas de contas virtuais/bancárias. As contas virtuais continuam em preparação no contrato existente.

## Copilot

Painel lateral expansível com identidade própria, tópicos contextuais, histórico de perguntas/respostas durante a sessão e pesquisa de temas. Identificado como **guia informativo local**, sem motor de IA. As sugestões adaptam-se à página e ao estado da conta; não afirma consultar encomendas ou documentos inexistentes. Respostas imediatas locais, sem simular processamento remoto. Links reais para páginas autorizadas. Escape restitui foco à origem. Histórico pode ser limpo e é descartado quando muda o perfil; sem persistência ou envio de texto.

O FAB permanece nas páginas públicas; no workspace o acesso está no header/sidebar para não sobrepor ações. Não confirma pagamentos, ativa licenças, altera permissões ou movimenta fundos.

## Movimento e temas

Globo 80s, malha 18s, placa 10s, brilho 6–7s. Animação restrita a elementos decorativos `aria-hidden`; controlo de pausa/retoma e `prefers-reduced-motion` em todas as superfícies novas. Skeleton e marca animada são puramente estados de apresentação.

`getSeason()` mantém `standard|christmas|new-year|product-launch|auto` e intensidade `subtle|balanced|festive`. Auth passa a reutilizar a configuração: Natal/ano novo acrescentam luz dourada e dois pequenos apontamentos facetados. Sem árvores, presentes ou decoração sobre campos. Standard/Product Launch omitem esses apontamentos. A escolha visual não modifica negócio, preço ou autorização. A landing conserva os temas anteriores. Valores de ambiente em rotas estáticas requerem rebuild para atualização.

## Execução

```sh
npm run typecheck -- --incremental false
NEXT_TELEMETRY_DISABLED=1 npm run build
MBWAY_BACKEND_URL=http://localhost:4000 npm run start -- --port 3005
MBPRO_TEST_URL=http://localhost:3005 NODE_PATH=/workspace/mbway-visual-tools/node_modules \
  /workspace/mbway-visual-tools/node_modules/.bin/playwright test --config qa/playwright.config.cjs
```

Ferramentas QA isoladas: Playwright 1.66.0, axe 4.14.1, Chromium do sistema. Nenhuma dependência runtime adicionada, nenhum lockfile/política de pacote alterado. Evidências e limitações em `DESIGN-003-REPORT.md`. A auditoria automática não substitui certificação integral de acessibilidade ou testes reais contra produção.

## Final Release 001

Consulta as [regras de marca](BRAND-GUIDELINES.md), o [sistema de movimento](MOTION-SYSTEM.md) e o [relatório de publicação](../FINAL-RELEASE-REPORT.md) para o estado da implementação e as evidências de verificação.
