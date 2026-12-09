# Adoção e evidências

1. Defina a tarefa, a stack, as restrições do consumidor e os estados necessários.
2. Consulte o índice (família e sinônimos) ou a CLI por função e sinônimo. Se várias peças servirem, compare fichas; não presuma equivalência pela aparência. Sem peça para a função, use as [receitas](RECEITAS.md) e registre a decisão de adaptar ou criar.
3. Registre ID, versão, commit, fonte, licença, contrato, dependências, tokens e variantes. Reutilize a revisão exata ou justifique adaptação/implementação nova. Não distribua material de procedência incerta.
4. Valide em três níveis:
   - **Componente:** contrato do mesmo código, versão, tema e variantes; casos normais, estados vazios/erro e interação.
   - **Consumidor:** importação real, composição, tema, teclado, foco, responsividade e estados. Repetir em cada consumidor.
   - **Jornada:** tarefa real do usuário, caminhos negativos, recuperação e autorização quando aplicável.
5. Registre revisão, ambiente, comando ou roteiro, resultado observado, responsável, aceite, lacunas e rollback. Mantenha testes não executados separados de aprovados. Provas podem ser herdadas apenas com equivalência demonstrada.
6. Mudou contrato, tema, variante, runtime, foco, dependência ou contexto? Reabra as provas afetadas. O CI é evidência, não decisão de publicar.

## Como integrar as peças de referência

- Copie `componentes/faro.mjs` e `componentes/faro.css` da revisão registrada (ou importe-os por caminho relativo) e ajuste o `import` mostrado na ficha ao seu caminho; não há pacote publicado.
- Carregue `faro.css` antes do CSS do produto e sobrescreva os tokens `--faro-*` no tema do consumidor; rode de novo o teste de contraste com os valores finais.
- Crie a região viva (`role="status"`) da página no HTML inicial e escreva nela os anúncios (ver fichas do alerta e do indicador).
- Teste no consumidor (FARO-108): não herde o resultado dos exemplos sem demonstrar equivalência.

## Ficha para copiar

| Campo | Preenchimento |
| --- | --- |
| Componente, versão e revisão Git | |
| Objetivo, quando usar e quando evitar | |
| API, variantes, estados e invariantes | |
| Semântica, teclado e foco | |
| Tema, breakpoints e dependências | |
| Origem, licença e consumidores | |
| Testes: método, ambiente e resultados | |
| Evidências herdadas, novas e pendentes | |
| Decisão, responsável e reversão | |

Não assuma conformidade WCAG apenas por um teste automatizado, nem libere ação crítica apenas porque a interface esconde um controle.
