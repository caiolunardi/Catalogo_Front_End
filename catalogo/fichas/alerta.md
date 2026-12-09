# Alerta

- ID: `faro-alerta` | versão: 0.2.0 | estado: experimental
- Família: feedback | tecnologia: web-nativa
- Implementação: [`alerta`](../../componentes/faro.mjs), com [CSS e tokens](../../componentes/faro.css)
- Origem: implementação de referência desta edição; sem dependências externas.
- Licença de redistribuição: a definir pelo mantenedor.

## Contrato

Mensagem inline com título e, opcionalmente, um parágrafo. Variantes `info`, `sucesso`, `aviso` e `erro` mudam só a cor e a barra lateral: **o título precisa nomear a natureza da mensagem** ("Erro: …", "Concluído: …") para não depender de cor (WCAG 1.4.1). Não substitui diálogo nem confirmação, não move foco e não some sozinho.

## API

```js
import { alerta } from './componentes/faro.mjs';
alerta({ titulo, mensagem, variante = 'info', urgente = false }) // → HTMLDivElement.faro-alerta
```

| Parâmetro | Tipo | Regra |
| --- | --- | --- |
| `titulo` | texto | obrigatório, não vazio (`TypeError`) |
| `mensagem` | texto | opcional; se informado, não vazio; ausente = sem `<p>` |
| `variante` | `info` \| `sucesso` \| `aviso` \| `erro` | outro valor → `RangeError` |
| `urgente` | booleano | `true` → `role="alert"`; `false` → `role="status"` |

## Quando usar

- Usar: resultado de uma ação, erro recuperável, aviso persistente na página, sucesso confirmado pelo servidor (FARO-054).
- Evitar: pedir decisão (use diálogo), mensagens que somem sozinhas, vários alertas urgentes seguidos, erro de um campo específico (associe ao campo, FARO-051).

## Acessibilidade e estados

- **Anúncio (WCAG 4.1.3):** um nó com `role="status"` criado junto com o texto pode não ser anunciado. Para mensagens que surgem depois do carregamento, insira o alerta dentro de uma região viva que **já exista** na página (por exemplo `<div role="status" aria-atomic="true">`) e remova o `role` do alerta, como faz o [exemplo](../../exemplos/painel.mjs); ver técnica W3C ARIA22 e a [receita de mensagens de estado](../../docs/RECEITAS.md#2-mensagens-de-estado-carregamento-vazio-erro-e-sucesso).
- `urgente: true` só para erro ou mudança que exige atenção imediata; alertas dinâmicos `role="alert"` são anunciados, mas interrompem (APG Alert). Não use para conteúdo presente no carregamento da página.
- Sem foco próprio nem teclado. Tema: `--faro-painel`, `--faro-linha`, `--faro-info|sucesso|aviso|erro`.

## Evidência e limites

A [composição sintética](../../exemplos/index.html) tem [teste no navegador](../../testes/navegador.mjs). Cada consumidor verifica seu tema, semântica, comportamento e contexto de foco. O ensaio não qualifica esta peça para produção.
