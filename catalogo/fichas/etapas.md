# Etapas de processamento

- ID: `faro-etapas` | versão: 0.2.0 | estado: experimental
- Família: feedback | tecnologia: web-nativa
- Implementação: [`etapas`](../../componentes/faro.mjs), com [CSS e tokens](../../componentes/faro.css)
- Origem: implementação de referência desta edição; sem dependências externas.
- Licença de redistribuição: a definir pelo mantenedor.

## Contrato

Lista ordenada com estados pendente, executando, concluida e falhou. Cada item exibe o estado em texto. A atualização e o anúncio de transições são decisões do consumidor.

## API

```js
import { etapas } from './componentes/faro.mjs';
etapas([{ titulo, estado }, ...]) // → HTMLOListElement.faro-etapas
```

| Campo | Tipo | Regra |
| --- | --- | --- |
| lista | array | obrigatória, ao menos um item (`TypeError`) |
| `titulo` | texto | obrigatório, não vazio (`TypeError`) |
| `estado` | `pendente` \| `executando` \| `concluida` \| `falhou` | outro valor → `RangeError`; exibido como "Pendente", "Em andamento", "Concluída", "Falhou" |

## Quando usar

- Usar: processo com etapas conhecidas e progresso observável pelo usuário.
- Evitar: navegação entre passos de formulário (não é um "stepper" interativo, não tem links nem teclado), progresso percentual contínuo (use `<progress>`).

## Acessibilidade e estados

- O estado está em texto, não só em cor. Para anunciar transições, atualize uma região viva já existente com uma frase curta ("Etapa 2 de 3 concluída"); não torne a lista inteira viva.
- Em falha, mostre também um alerta com a causa e a ação de recuperação (FARO-004).
- Re-renderizar substitui a lista: preserve o foco do usuário fora dela. Tema: herda `--faro-texto`.

## Evidência e limites

A [composição sintética](../../exemplos/index.html) tem [teste no navegador](../../testes/navegador.mjs). Cada consumidor verifica seu tema, semântica, comportamento e contexto de foco. O ensaio não qualifica esta peça para produção.
