# Cartão

- ID: `faro-cartao` | versão: 0.2.0 | estado: experimental
- Família: composicao | tecnologia: web-nativa
- Implementação: [`cartao`](../../componentes/faro.mjs), com [CSS e tokens](../../componentes/faro.css)
- Origem: implementação de referência desta edição; sem dependências externas.
- Licença de redistribuição: a definir pelo mantenedor.

## Contrato

Agrupa um título e um nó de conteúdo. Escolha o nível de título conforme a hierarquia da página. Não fornece comportamento clicável nem cria ponto de Tab.

## API

```js
import { cartao } from './componentes/faro.mjs';
cartao({ titulo, conteudo, nivel = 2 }) // → HTMLDivElement.faro-cartao
```

| Parâmetro | Tipo | Regra |
| --- | --- | --- |
| `titulo` | texto | obrigatório, não vazio (`TypeError`) |
| `conteudo` | `Node` | obrigatório (`TypeError`); o consumidor cria o conteúdo com DOM seguro, sem interpolar HTML (FARO-080) |
| `nivel` | inteiro 2–6 | fora da faixa → `RangeError` |

## Quando usar

- Usar: agrupar um resultado, um resumo ou uma seção com título próprio.
- Evitar: cartão inteiro clicável (crie link/botão explícito dentro do conteúdo), nível de título que pule a hierarquia.

## Acessibilidade e estados

- Semântica: `<div>` com `<hN>`; o título entra na navegação por cabeçalhos. Use um `<ul>/<li>` externo quando houver lista de cartões.
- Sem estados próprios. Texto longo quebra (`overflow-wrap: anywhere`). Tema: `--faro-painel`, `--faro-texto`, `--faro-linha`.

## Evidência e limites

A [composição sintética](../../exemplos/index.html) tem [teste no navegador](../../testes/navegador.mjs). Cada consumidor verifica seu tema, semântica, comportamento e contexto de foco. O ensaio não qualifica esta peça para produção.
