# Alerta

- ID: `faro-alerta` | versão: 0.1.0 | estado: experimental
- Família: feedback | tecnologia: web-nativa
- Implementação: [`alerta`](../../componentes/faro.mjs), com [CSS e tokens](../../componentes/faro.css)
- Origem: implementação de referência desta edição; sem dependências externas.
- Licença de redistribuição: a definir pelo mantenedor.

## Contrato

Mensagem inline com título e conteúdo. Variantes info, sucesso, aviso e erro. Use urgente=true somente para atualização que requer anúncio imediato; a mensagem não depende de cor. Não substitui diálogo nem confirmação.

## Evidência e limites

A [composição sintética](../../exemplos/index.html) tem [teste no navegador](../../testes/navegador.mjs). Cada consumidor verifica seu tema, semântica, comportamento e contexto de foco. O ensaio não qualifica esta peça para produção.
