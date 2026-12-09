# Indicador de carregamento

- ID: `faro-indicador` | versão: 0.2.0 | estado: experimental
- Família: feedback | tecnologia: web-nativa
- Implementação: [`indicador`](../../componentes/faro.mjs), com [CSS e tokens](../../componentes/faro.css)
- Origem: implementação de referência desta edição; sem dependências externas.
- Licença de redistribuição: a definir pelo mantenedor.

## Contrato

Status textual com indicador decorativo. O rótulo precisa explicar o processo. Desliga a animação com preferência de movimento reduzido.

## API

```js
import { indicador } from './componentes/faro.mjs';
indicador({ rotulo = 'Carregando' } = {}) // → HTMLSpanElement.faro-indicador[role=status]
```

| Parâmetro | Tipo | Regra |
| --- | --- | --- |
| `rotulo` | texto | padrão "Carregando"; vazio → `TypeError`. Prefira específico: "Buscando processos…" |

## Quando usar

- Usar: espera de duração desconhecida, junto da área que está carregando.
- Evitar: progresso mensurável (use `<progress>` ou etapas), indicador sem texto, vários indicadores simultâneos para a mesma operação.

## Acessibilidade e estados

- O nó já nasce com `role="status"`; inserido dinamicamente junto com o texto, **pode não ser anunciado** (técnica ARIA22 exige o contêiner antes da mensagem). Para garantir o anúncio, mantenha uma região `role="status"` fixa e escreva nela, ou insira o indicador dentro dela.
- Movimento reduzido: `@media (prefers-reduced-motion: reduce)` para a rotação (verificado no teste do navegador). Ao terminar, substitua por resultado, vazio ou erro (não deixe o indicador órfão).
- Tema: herda `currentColor`.

## Evidência e limites

A [composição sintética](../../exemplos/index.html) tem [teste no navegador](../../testes/navegador.mjs). Cada consumidor verifica seu tema, semântica, comportamento e contexto de foco. O ensaio não qualifica esta peça para produção.
