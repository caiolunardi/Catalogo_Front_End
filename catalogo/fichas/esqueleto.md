# Esqueleto de carregamento

- ID: `faro-esqueleto` | versão: 0.1.0 | estado: experimental
- Família: feedback | tecnologia: web-nativa
- Implementação: [`esqueleto`](../../componentes/faro.mjs), com [CSS e tokens](../../componentes/faro.css)
- Origem: implementação de referência desta edição; sem dependências externas.
- Licença de redistribuição: a definir pelo mantenedor.

## Contrato

Reserva espaço visual sem anunciar nada. É decorativo (`aria-hidden="true"`): combine com um status textual separado quando o carregamento importa.

## API

```js
import { esqueleto } from './componentes/faro.mjs';
esqueleto() // → HTMLDivElement.faro-esqueleto (1rem de altura; repita para várias linhas)
```

Sem parâmetros e sem erros.

## Quando usar

- Usar: carregamento curto de um bloco cujo formato já é conhecido (lista de resultados, cartão), para evitar salto de layout (CLS, FARO-070).
- Evitar: como único sinal de carregamento; sob uma sobreposição opaca (fica invisível, como no exemplo); carregamentos longos sem texto de progresso.

## Acessibilidade e estados

- Sempre acompanhado de texto de status em região viva já existente ("Carregando resultados…", WCAG 4.1.3); marque a região de resultados com `aria-busy="true"` enquanto carrega, se útil.
- Remova os esqueletos quando os dados chegarem ou quando falhar; nunca deixe esqueleto em estado de erro ou vazio.
- Sem animação (nada a desligar para movimento reduzido). Tema: `--faro-fundo`, `--faro-linha`.

## Evidência e limites

A [composição sintética](../../exemplos/index.html) tem [teste no navegador](../../testes/navegador.mjs). Cada consumidor verifica seu tema, semântica, comportamento e contexto de foco. O ensaio não qualifica esta peça para produção.
