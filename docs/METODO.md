# FARO: método de engenharia frontend e UX

Edição pública do método **1.2**, aprovada pelo mantenedor em 9 de dezembro de 2026, conforme FARO-114. Esta revisão incorpora FARO-037, FARO-038 e FARO-094; o aceite do método não homologa componentes nem consumidores. Aplica-se a interfaces de qualquer stack. O projeto consumidor mantém sua identidade visual e suas regras de negócio. Uma norma define expectativas; a conformidade depende das evidências do produto.

## Interpretação e critério de prova
- **OBRIGATÓRIO**: atender quando aplicável; registrar inaplicabilidade ou exceção.
- **RECOMENDADO**: preferir, admitindo alternativa justificada.
- **CONDICIONAL**: exigir quando a funcionalidade ou risco existir.
- Não confundir norma ratificada com componente implementado, verificado, auditado, aceito ou implantado.
- Aplicar proporcionalmente ao risco: protótipo, aplicação funcional, dados reais, processo crítico. Não há exceção automática de segurança ou acessibilidade por ser beta público.
- A ordem deliberada é: **norma → padrões de construção/contratos → auditoria de componentes → páginas → jornadas → remediação**.

## 1. Fundamentos de UX
- **FARO-001 [OBRIGATÓRIO]** — Projetar pelo objetivo, tarefa e perfil do usuário, não pela organização do código ou do banco.
- **FARO-002 [OBRIGATÓRIO]** — Comportamentos equivalentes são consistentes; divergências exigem razão funcional.
- **FARO-003 [OBRIGATÓRIO]** — Acessibilidade integra o projeto desde requisitos e implementação.
- **FARO-004 [OBRIGATÓRIO]** — Ações e estados são previsíveis; usuários conseguem reconhecer e recuperar erros proporcionais ao risco.
- **FARO-005 [RECOMENDADO]** — Minimizar passos e carga cognitiva, sem omitir informação ou ação essencial.
- **FARO-006 [OBRIGATÓRIO]** — Alegações de qualidade exigem observação e evidência; impressão estética não é prova.

## 2. Engenharia de frontend
- **FARO-010 [OBRIGATÓRIO]** — Separar apresentação, estado de UI, navegação, serviços e validação de usabilidade; validação autoritativa de negócio pertence ao servidor.
- **FARO-011 [OBRIGATÓRIO]** — Componentes compartilhados têm responsabilidade, API e dependências explícitas; evitar generalização artificial.
- **FARO-012 [OBRIGATÓRIO]** — Reutilizar comportamentos equivalentes sem acoplar indevidamente módulos distintos.
- **FARO-013 [OBRIGATÓRIO]** — Não impor framework; escolher Vite/JS, React, TypeScript etc. por requisitos, custos e evidência.
- **FARO-014 [OBRIGATÓRIO]** — Refatorações mantêm contratos, verificação e reversão proporcionais, sem alterações incidentais.

## 3. Design system e contratos dos componentes
- **FARO-020 [OBRIGATÓRIO]** — Cada componente compartilhado documenta objetivo, variações, propriedades, estado, semântica, interação, responsividade, temas e critérios de teste, quando aplicáveis.
- **FARO-021 [OBRIGATÓRIO]** — Utilizar tokens semânticos e regras coerentes; identidade visual específica permanece no produto.
- **FARO-022 [OBRIGATÓRIO]** — Implementar os estados pertinentes (normal, hover, foco, selecionado, desabilitado, carregamento, sucesso e erro) com comunicação compreensível.
- **FARO-023 [OBRIGATÓRIO]** — Inventariar componentes equivalentes antes de criar novo; justificar duplicação/variante.
- **FARO-024 [OBRIGATÓRIO]** — Documentar identidade/versão, variantes e mapa de consumidores de cada componente compartilhado sujeito a homologação reutilizável; explicitar que duas implementações semelhantes não compartilham prova sem equivalência demonstrada.

**Ficha de componente a derivar:** identificação e versão, responsável, usos recomendados/não recomendados, props, invariantes, estados, teclado/toque/mouse, semântica, gerenciamento de foco, tema, viewport, segurança, exemplos e testes/evidências. Nem todos os campos se aplicam a componentes não interativos.

## 4. Acessibilidade
- **FARO-030 [OBRIGATÓRIO]** — WCAG 2.2 AA como objetivo de conformidade; verificar exigências institucionais e eMAG quando aplicáveis. Não alegar certificação sem auditoria específica.
- **FARO-031 [OBRIGATÓRIO]** — Preferir HTML semântico e controles nativos; seguir WAI-ARIA APG quando customizados.
- **FARO-032 [OBRIGATÓRIO]** — Todas as ações essenciais acessíveis por teclado, foco visível, ordem correta e foco tratado em modais/SPA.
- **FARO-033 [OBRIGATÓRIO]** — Contraste conforme critérios aplicáveis: texto normal 4,5:1, grande 3:1, elementos não textuais significativos 3:1; respeitar exceções oficiais. Não codificar estado só em cor.
- **FARO-034 [OBRIGATÓRIO]** — Alvos de ponteiro WCAG 2.2 AA com 24×24 CSS px ou exceções previstas; **recomendado** ~44×44 para ações importantes.
- **FARO-035 [OBRIGATÓRIO]** — Zoom, reflow e adaptação sem perda da informação/ação essencial nos limites WCAG aplicáveis; estratégia explícita para tabelas.
- **FARO-036 [OBRIGATÓRIO]** — Combinar teste automático e manual (teclado e leitores de tela quando relevantes); axe/Lighthouse não comprovam conformidade integral.
- **FARO-037 [OBRIGATÓRIO]** — Mensagens de status (carregando, contagem de resultados, nenhum resultado, erro, sucesso) são anunciadas sem mover o foco (WCAG 2.2, 4.1.3), por uma região viva presente antes da mensagem; `alert` só para o que exige atenção imediata.
- **FARO-038 [OBRIGATÓRIO]** — Componente que recebe foco não fica totalmente encoberto por conteúdo do autor (sobreposições, cabeçalhos fixos, banners) (WCAG 2.2, 2.4.11); conteúdo coberto e inativo fica inerte.

## 5. Navegação e arquitetura da informação
- **FARO-040 [OBRIGATÓRIO]** — Menus, grupos e conceitos refletem a atividade e linguagem do público-alvo.
- **FARO-041 [OBRIGATÓRIO]** — Deixar identificáveis página atual, opções e retorno.
- **FARO-042 [OBRIGATÓRIO]** — Sidebar, abas, breadcrumbs e outros padrões mantêm comportamento consistente e seleção semântica.
- **FARO-043 [RECOMENDADO]** — Usar divulgação progressiva sem ocultar função essencial.
- **FARO-044 [CONDICIONAL]** — Modos alternativos da mesma tarefa preservam acesso às funções e estados relevantes.

## 6. Formulários, prevenção e recuperação de erros
- **FARO-050 [OBRIGATÓRIO]** — Campos com labels permanentes, obrigatoriedade e instruções claras; placeholder não é label.
- **FARO-051 [OBRIGATÓRIO]** — Validação explica erro, localização e correção; mensagens associadas aos controles.
- **FARO-052 [OBRIGATÓRIO]** — Evitar perda de preenchimento em erros recuperáveis; rascunhos respeitam política de segurança/privacidade.
- **FARO-053 [CONDICIONAL]** — Destruição, irreversibilidade e decisões administrativas exigem prevenção, confirmação ou desfazer proporcional.
- **FARO-054 [OBRIGATÓRIO]** — Distinguir editar, validar, processar, confirmar protocolo e falhar; nunca afirmar gravação antes do backend confirmar.
- **FARO-055 [CONDICIONAL]** — Evitar duplo envio na UI; garantir idempotência de operações críticas também no backend.

## 7. Responsividade e conteúdo
- **FARO-060 [OBRIGATÓRIO]** — Layout adapta sem depender de dimensões fixas de tela.
- **FARO-061 [RECOMENDADO]** — Testar 320, 360, 390, 480, 768, 1024 e 1440 CSS px, zoom/orientação e conteúdos longos; matriz ilustrativa, não exclusiva.
- **FARO-062 [OBRIGATÓRIO]** — Mobile não omite informação ou operação essencial sem alternativa equivalente.
- **FARO-063 [CONDICIONAL]** — Tabelas, grades e calendários têm solução responsiva explícita e legível.

## 8. Desempenho e percepção de velocidade
- **FARO-070 [RECOMENDADO]** — Metas de bons Core Web Vitals: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1, preferencialmente percentil 75 em campo; justificar exceções.
- **FARO-071 [OBRIGATÓRIO]** — Evitar dependências, renderizações, transferências e cálculos sem valor; medir antes de reescrever.
- **FARO-072 [OBRIGATÓRIO]** — Mostrar carregamento e processamento com feedback honesto.
- **FARO-073 [OBRIGATÓRIO]** — Distinguir laboratório de dados de campo e reportar ambiente, revisão e condições.

## 9. Segurança e privacidade
- **FARO-080 [OBRIGATÓRIO]** — Texto externo não entra no DOM como código executável; renderização contextual segura, sem interpolar HTML não confiável.
- **FARO-081 [OBRIGATÓRIO]** — Ocultar UI não é controle de autorização; validar no servidor por perfil, recurso e operação.
- **FARO-082 [OBRIGATÓRIO]** — Minimizar dados pessoais em URLs, storage, logs e telemetria.
- **FARO-083 [OBRIGATÓRIO]** — Erros não divulgam segredos, tokens ou detalhes internos sensíveis.

## 10. Conteúdo e linguagem
- **FARO-090 [OBRIGATÓRIO]** — Linguagem, rótulos e instruções compatíveis com público e tarefa.
- **FARO-091 [OBRIGATÓRIO]** — Ações claras, sem ambiguidade; evitar rótulos genéricos sem contexto.
- **FARO-092 [CONDICIONAL]** — Ajuda contextual quando complexidade ou consequências justificarem.
- **FARO-093 [OBRIGATÓRIO]** — Diferenciar estado vazio, filtro sem resultado, erro e falta de permissão.
- **FARO-094 [OBRIGATÓRIO]** — Cada estado (carregamento, vazio, nenhum resultado, erro, sem permissão, sucesso) tem texto específico, ação de saída quando existir e anúncio definido; aplicação prática nas [receitas](RECEITAS.md).

## 11. Testes de componentes, páginas e jornadas
- **FARO-100 [OBRIGATÓRIO]** — Testar contrato de componentes amplamente reutilizados, incluindo estados e casos negativos.
- **FARO-101 [OBRIGATÓRIO]** — Avaliar páginas pela composição: hierarquia, legibilidade, responsividade, acessibilidade e interação entre componentes.
- **FARO-102 [OBRIGATÓRIO]** — Exercitar tarefas ponta a ponta, incluindo cancelamento, erros e recuperação.
- **FARO-103 [OBRIGATÓRIO]** — Toda prova traz SHA, ambiente, comando/método, resultado observado e limitações.
- **FARO-104 [OBRIGATÓRIO]** — Selecionar testes automatizados/manuais conforme risco; resultado automático verde não comprova usabilidade.
- **FARO-105 [RECOMENDADO/CONDICIONAL]** — Para fluxos críticos, avaliar com usuários representativos quando viável, com registros minimizados.
- **FARO-106 [OBRIGATÓRIO]** — Organizar homologação em três camadas: contrato do componente (prova profunda por implementação/revisão e variantes pertinentes), integração de cada consumidor (smoke próprio) e jornada de negócio distinta (prova funcional/negativa proporcional). Não repetir manualmente a suíte profunda em toda página equivalente.
- **FARO-107 [OBRIGATÓRIO]** — Reutilizar evidência do componente somente quando a mesma implementação/versão e as mesmas premissas relevantes de contrato, variantes, estilos, ambiente e comportamento forem demonstradas e rastreáveis a SHA, método, resultado e aceite. Similaridade visual não prova equivalência. Sem prova, marcar pendente e testar o necessário.
- **FARO-108 [OBRIGATÓRIO]** — Verificar em **cada consumidor** importação real, props/dados, composição, CSS/tema, ordem de Tab e foco entre componentes, responsividade, estados e ligações com os fluxos. Uma homologação de componente não equivale a homologação automática de página ou jornada.
- **FARO-109 [OBRIGATÓRIO]** — Reabrir provas afetadas por mudança em código, contrato, variante, contexto, estilo, foco, dados, segurança ou regressão; selecionar retestes por matriz de impacto e risco, sem multiplicar cegamente todas as páginas × viewports. Preservar verificações críticas de acessibilidade, autorização e fluxo de negócio. Registrar evidências herdadas, testes novos e lacunas separadamente.

**Aplicação prática:** [guia de adoção e ficha de evidência](ADOCAO.md). Os itens FARO-100–109 coexistem com FARO-030–038, FARO-080–083 e FARO-113; reuso **nunca** dispensa segurança, leitor de tela quando pertinente, nem aceite humano de diferenças relevantes.

## 12. Governança, proporcionalidade e exceções
- **FARO-110 [OBRIGATÓRIO]** — Diferenciar protótipos e sistemas operacionais, com verificação proporcional ao risco.
- **FARO-111 [OBRIGATÓRIO]** — Exceções justificadas, com risco, compensação, aprovador e prazo de revisão.
- **FARO-112 [OBRIGATÓRIO]** — Não conformidades: crítica (segurança/função essencial); alta (acessibilidade essencial/jornada crítica); média (impacto material UX/desempenho); baixa (imperfeição localizada).
- **FARO-113 [OBRIGATÓRIO]** — Autochecagem, revisão independente, aceite humano e publicação são atos distintos.
- **FARO-114 [OBRIGATÓRIO]** — Norma evolui por decisão versionada; projetos decidem adoção e evidências localmente.

## Sequência de adoção

1. Defina tarefa, público, risco e contratos.
2. Consulte o catálogo e as [receitas de tela](RECEITAS.md) e registre o que será reutilizado, adaptado ou criado.
3. Verifique componentes compartilhados, composição das páginas e jornadas completas.
4. Priorize remediações por impacto e registre o aceite e as lacunas.

## Referências
- [WCAG 2.2 — W3C](https://www.w3.org/TR/WCAG22/)
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [Nielsen Norman Group — 10 heurísticas](https://www.nngroup.com/articles/ten-usability-heuristics/)
- [Google web.dev — Core Web Vitals](https://web.dev/articles/vitals)
- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)
- [eMAG brasileiro](https://emag.governoeletronico.gov.br/)

Referências não são testes executados e devem ter suas versões conferidas quando forem usadas em homologações.
