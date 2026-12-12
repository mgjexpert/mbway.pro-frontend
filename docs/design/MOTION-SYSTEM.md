# Movimento MB-Pro

O movimento tem três funções: identificar alterações de estado, orientar a navegação e dar profundidade às superfícies públicas.

| Superfície | Implementação |
|---|---|
| Landing | Living Grid em SVG/CSS, luz ambiental e ondulação lenta |
| Login e registo | Globo e malha tecnológica em camadas, com controlo de pausa |
| Feedback | Estados de hover, focus, pressed e loading nos componentes reutilizáveis |
| Área de trabalho | Gráfico DEMO com períodos e tooltips, skeleton enquanto a API responde |
| Identidade | Fita M animada, com variante estática para movimento reduzido |

`prefers-reduced-motion` suspende o movimento decorativo. Os estados e mensagens continuam legíveis ao navegar com teclado ou leitor de ecrã. A decoração não pode bloquear campos, foco ou ações.

`MBPRO_VISUAL_THEME` aceita `standard`, `christmas`, `new-year`, `product-launch` e `auto`. A intensidade aceita `subtle`, `balanced` e `festive`. Consulta [o calendário em código](../../lib/season.ts) para as datas UTC. Nas rotas estáticas o tema é fixado no build.
