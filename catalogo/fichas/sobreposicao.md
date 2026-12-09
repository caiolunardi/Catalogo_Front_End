# Sobreposição de carregamento

- ID: `lux-sobreposicao` | versão: 0.1.0 | estado: experimental
- Família: feedback | tecnologia: web-nativa
- Implementação: [`sobreposicao`](../../componentes/lux.mjs), com [CSS e tokens](../../componentes/lux.css)
- Origem: implementação de referência desta edição; sem dependências externas.
- Licença de redistribuição: a definir pelo mantenedor.

## Contrato

Cobre visualmente um pai posicionado. Não é modal, não captura foco e não desabilita ações. O consumidor deve desabilitar ou ocultar controles se a ação realmente tiver de ser bloqueada.

## Evidência e limites

A [composição sintética](../../exemplos/index.html) tem [teste no navegador](../../testes/navegador.mjs). Cada consumidor verifica seu tema, semântica, comportamento e contexto de foco. O ensaio não qualifica esta peça para produção.
