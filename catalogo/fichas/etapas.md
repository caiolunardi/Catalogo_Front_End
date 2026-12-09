# Etapas de processamento

- ID: `faro-etapas` | versão: 0.1.0 | estado: experimental
- Família: feedback | tecnologia: web-nativa
- Implementação: [`etapas`](../../componentes/faro.mjs), com [CSS e tokens](../../componentes/faro.css)
- Origem: implementação de referência desta edição; sem dependências externas.
- Licença de redistribuição: a definir pelo mantenedor.

## Contrato

Lista ordenada com estados pendente, executando, concluida e falhou. Cada item exibe o estado em texto. A atualização e o anúncio de transições são decisões do consumidor.

## Evidência e limites

A [composição sintética](../../exemplos/index.html) tem [teste no navegador](../../testes/navegador.mjs). Cada consumidor verifica seu tema, semântica, comportamento e contexto de foco. O ensaio não qualifica esta peça para produção.
