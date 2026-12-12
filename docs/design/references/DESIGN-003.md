# MBWAY.PRO — MISSION DESIGN-003
## Premium Visual Experience & High-Fidelity Implementation

Assume simultaneamente as funções de Senior Brand Designer, Lead Product Designer, Motion Designer e Senior Frontend Engineer, especializado em plataformas Fintech internacionais.

**Repositório:** https://github.com/mgjexpert/mbway.pro-frontend

**Website:** https://mbway.pro

## 1. Contexto e autoridade visual

A landing page atualmente desenvolvida apresenta uma evolução positiva e deve ser preservada.

Contudo, o logótipo, login, registo, dashboard e componentes internos ainda não atingem o nível de excelência pretendido.

As duas novas maquetes anexadas constituem a referência visual oficial para esta missão.

Utiliza especialmente a segunda imagem como referência para o sistema de marca, autenticação, dashboard, componentes e AI Copilot.

Não utilizar as imagens apenas como inspiração. Estudar cuidadosamente e reproduzir:

- Composição e proporções.
- Identidade visual.
- Paleta cromática.
- Tipografia e hierarquia.
- Profundidade e iluminação.
- Texturas e fundos.
- Componentes e iconografia.
- Botões e estados interativos.
- Sofisticação e qualidade global.

Não quero um resultado genérico com aparência de template criado por IA.

## 2. Metodologia obrigatória

Utiliza os plugins e skills disponíveis de Build Web Apps, Product Design, frontend-skill, image-to-code, design-qa e Playwright.

Antes de alterar código:

- Analisa o frontend existente.
- Identifica os componentes reutilizáveis.
- Verifica as dependências instaladas.
- Analisa os contratos com o backend.
- Preserva o trabalho funcional em desenvolvimento noutras branches.
- Guarda as maquetes em docs/design/references/.
- Cria ou atualiza o documento DESIGN-SYSTEM.md.

Trabalha na branch visual existente ou cria uma branch dedicada, sem sobrescrever alterações de desenvolvimento funcional.

## 3. MISSION A — Branding MB-Pro

Substituir o atual logótipo pelo conceito apresentado nas novas maquetes.

Desenvolver um símbolo próprio, baseado numa fita tridimensional fluida em forma de M, representando movimento, ligação, tecnologia e fluxos de pagamento.

Características:

- Geometria elegante e reconhecível.
- Verde esmeralda e turquesa.
- Gradientes controlados.
- Excelente legibilidade em pequenas dimensões.
- Identidade institucional premium.
- Independência visual das marcas dos meios de pagamento.

Criar os recursos reais em SVG:

- Logo principal MB-Pro com assinatura MBWAY.PRO.
- Logo horizontal.
- Símbolo isolado.
- Versão sobre fundo escuro.
- Versão sobre fundo claro.
- Versão monocromática.
- Favicon.
- Ícone da aplicação.
- Versão animada para carregamento e onboarding.

O SVG deve ser genuinamente vetorial, sem imagens raster incorporadas.

Não acrescentar símbolos de marca registada sem confirmação.

Aplicar a nova identidade consistentemente em toda a aplicação.

## 4. MISSION B — Design System

Construir um sistema visual centralizado.

Paleta de partida:

- Deep Navy: #081F2A
- Deep Emerald: #00564A
- Emerald: #008B79
- Turquoise: #3FD6B3
- Electric Blue: #3B82F6
- Mint: #E8F7F4
- Ivory: #F8FAF6
- White: #FFFFFF
- Graphite: #10262B

Tipografia: Inter ou Inter Tight, complementada por Manrope quando necessário.

Definir tokens para cores, espaçamentos, tipografia, raios, bordas, sombras, animações e estados semânticos.

Criar componentes reutilizáveis para toda a aplicação:

- Buttons.
- Inputs.
- Selects.
- Cards.
- Dialogs.
- Tooltips.
- Dropdowns.
- Tabs.
- Badges.
- Toasts.
- Progress indicators.
- Skeleton loaders.
- Data tables.
- Empty states.
- Error states.

Os componentes devem apresentar consistência absoluta entre páginas.

## 5. MISSION C — Login e registo

Redesenhar profundamente a experiência de autenticação.

Utilizar a maquete como referência direta.

### Área visual

Criar uma composição premium com fundo navy e esmeralda, atmosfera tecnológica, malha luminosa, linhas de fluxo e representação subtil de conectividade internacional.

A representação do globo digital deve transmitir tecnologia e conectividade, sem sugerir cobertura geográfica não comprovada.

Evitar ilustrações infantis, árvores de Natal simplistas ou elementos decorativos com aparência de clipart.

Adicionar profundidade, iluminação controlada e animações suaves.

### Área funcional

Criar um formulário sofisticado, com elevada legibilidade e excelente experiência de utilização.

Implementar:

- Campos com iconografia discreta.
- Labels claros.
- Validação em tempo real.
- Indicadores de foco.
- Visualização da palavra-passe.
- Indicador dos requisitos de segurança.
- Feedback de erros contextual.
- Recuperação de palavra-passe, quando suportada.
- Estados de loading.
- Transições entre login e registo.
- Confirmação de email.
- Navegação por teclado.

### Registo progressivo

Transformar o formulário de registo longo numa experiência por etapas, preservando os campos obrigatórios e o contrato de autenticação existente.

Etapa 1 — Conta.
Etapa 2 — Empresa e perfil.
Etapa 3 — Confirmação e próximos passos.

Reduzir a carga cognitiva e apresentar o progresso de forma elegante.

Google e Microsoft apenas devem aparecer como opções funcionais se as respetivas integrações estiverem configuradas e testadas.

## 6. MISSION D — Botões e microinterações

Substituir os botões genéricos por componentes com identidade própria.

O botão principal deve utilizar a linguagem visual das maquetes:

- Gradiente esmeralda controlado.
- Excelente contraste.
- Profundidade subtil.
- Highlight discreto.
- Ícones alinhados.
- Tipografia elegante.
- Feedback imediato.

Implementar todos os estados:

Default, hover, pressed, focus, disabled, loading e success.

Adicionar microinterações com Motion ou CSS, sem comprometer desempenho, acessibilidade ou clareza.

Não exagerar nos efeitos luminosos.

## 7. MISSION E — Dashboard Premium

Transformar o dashboard num verdadeiro centro de operações do merchant.

### Navegação

Criar uma sidebar premium com fundo navy/esmeralda, identidade visual própria, navegação contextual, estados ativos elegantes e possibilidade de recolher e expandir.

### Header operacional

Incluir identificação do merchant, notificações, pesquisa ou navegação rápida, estado da conta e acesso ao perfil, de acordo com as funcionalidades existentes.

### Área principal

Reproduzir a organização apresentada na segunda maquete:

- Licenças ativas.
- Estado da conta.
- Progresso do onboarding.
- Indicadores operacionais.
- Próximos passos.
- Ações rápidas.
- Timeline de atividades.
- Licenças adquiridas.
- Referências das contas virtuais.
- Gráficos interativos, quando existirem dados.
- Documentação API.
- Liberações previstas.

Criar variantes para merchant DEMO, merchant em onboarding, merchant com licenças ativas e merchant sujeito a restrições.

Não mostrar o mesmo dashboard fictício para todos os utilizadores.

### Interatividade

Implementar gráficos com tooltips, filtros de período quando suportados, expansão de componentes, atualização de estados, navegação contextual e transições suaves.

Todos os botões e ações devem ter um destino ou comportamento real.

Não inventar métricas financeiras, saldos, contas bancárias, cartões ou transações. Dados ilustrativos devem estar claramente identificados como DEMO.

## 8. MISSION F — MB-Pro AI Copilot

Criar uma experiência de assistência integrada no produto.

O Copilot deve ter:

- Painel lateral expansível.
- Identidade visual própria.
- Histórico de conversa.
- Sugestões contextuais.
- Estados de processamento.
- Interface de mensagens premium.
- Orientação de onboarding.
- Apoio na escolha de licenças.
- Acompanhamento das ativações.
- Apoio à integração técnica.
- Consulta de informação operacional autorizada.

A interface deve adaptar as sugestões à página e ao estado do merchant.

Quando não existir um motor de IA integrado, disponibilizar apenas um guia informativo claramente identificado, sem simular inteligência operacional inexistente.

Nunca permitir confirmação de pagamentos, alteração de permissões ou movimentação autónoma de fundos.

## 9. MISSION G — Motion e temas sazonais

Manter a malha tecnológica viva como elemento transversal da identidade.

Criar animações reutilizáveis através de CSS, SVG, Canvas ou Motion.

O Natal e Ano Novo devem ser tratados como uma edição sazonal sofisticada e configurável.

Utilizar elementos tridimensionais premium, iluminação dourada e pequenos apontamentos festivos.

Evitar que a decoração interfira com formulários, textos, botões ou operações.

Respeitar prefers-reduced-motion e assegurar desempenho adequado em mobile.

## 10. Preservação da plataforma

Não alterar a arquitetura financeira, regras de negócio, autenticação, migrations Supabase, secrets ou contratos API.

Não reintroduzir a gestão de providers no merchant.

Utilizar os logótipos oficiais ou autorizados dos meios de pagamento existentes, preservando cores e proporções.

Não apresentar como disponíveis meios de pagamento ainda não homologados.

Preservar a configuração de imagens compatível com os limites da Vercel.

Não contratar serviços pagos nem aumentar custos sem autorização.

## 11. Controlo de qualidade visual obrigatório

Não considerar a missão concluída apenas porque o código compila.

Executar a aplicação e utilizar Playwright para navegar e capturar screenshots reais.

Comparar cada screenshot com a respetiva maquete.

Validar:

- Desktop 1920 × 1080.
- Desktop 1440 × 900.
- Laptop 1280 × 720.
- Tablet.
- Mobile 390 × 844.

Corrigir iterativamente proporções, cores, margens, espaçamentos, botões, tipografia, contraste e qualidade visual.

Testar ainda navegação, formulários, estados de erro, acessibilidade, responsividade e animações.

Realizar os testes funcionais sem efetuar pagamentos reais.

## 12. Entrega final

Entregar:

- Código implementado e funcional.
- Design System documentado.
- Brand assets SVG.
- Login e registo redesenhados.
- Dashboard premium.
- Componentes reutilizáveis.
- Sistema de animação.
- Interface Copilot.
- Screenshots comparativos.
- Relatório de testes.
- Commits pequenos e verificáveis.
- Pull request e Vercel Preview.

Não publicar automaticamente em produção.

Executar autonomamente as subtarefas, evitando ciclos desnecessários de perguntas.

O objetivo é atingir a qualidade visual de uma plataforma Fintech internacional premium, preservando integralmente a integridade funcional do MBWAY.PRO.