# Sobreposição de carregamento

- ID: `faro-sobreposicao` | versão: 0.2.0 | estado: experimental
- Família: feedback | tecnologia: web-nativa
- Implementação: [`sobreposicao`](../../componentes/faro.mjs), com [CSS e tokens](../../componentes/faro.css)
- Origem: implementação de referência desta edição; sem dependências externas.
- Licença de redistribuição: a definir pelo mantenedor.

## Contrato

Cobre visualmente um pai posicionado (`position: relative`) com fundo opaco e um indicador. Não é modal, não captura foco e não desabilita ações (`pointer-events: none`: cliques atravessam). O consumidor deve desabilitar ou tornar inerte o que estiver coberto se a ação realmente tiver de ser bloqueada.

## API

```js
import { sobreposicao } from './componentes/faro.mjs';
sobreposicao({ rotulo = 'Processando' } = {}) // → HTMLDivElement.faro-sobreposicao com indicador
```

| Parâmetro | Tipo | Regra |
| --- | --- | --- |
| `rotulo` | texto | padrão "Processando"; vazio → `TypeError` |

## Quando usar

- Usar: bloco que está sendo recalculado e cujo conteúdo antigo não deve ser lido como atual.
- Evitar: bloquear a página inteira, cobrir controles que continuam ativos, combinar com esqueleto no mesmo bloco (a sobreposição opaca o esconde).

## Acessibilidade e estados

- **Foco não encoberto (WCAG 2.2, 2.4.11, AA):** se a área coberta tiver controles focáveis, aplique `inert` (ou `disabled`) a eles enquanto a sobreposição existir; caso contrário, o foco de teclado fica escondido e o clique passa "através".
- O conteúdo coberto continua no leitor de tela: use `inert` ou `aria-busy="true"` no bloco e anuncie o término numa região viva já existente.
- Remova a sobreposição e o `inert` também em erro e cancelamento. Tema: `--faro-painel`, `--faro-texto`.

## Evidência e limites

A [composição sintética](../../exemplos/index.html) tem [teste no navegador](../../testes/navegador.mjs). Cada consumidor verifica seu tema, semântica, comportamento e contexto de foco. O ensaio não qualifica esta peça para produção.
