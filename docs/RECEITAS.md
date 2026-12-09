# Receitas de tela

Receitas curtas para montar ou revisar uma **tela inteira** com as peças do catálogo e HTML nativo. Não são componentes nem norma: aplicam o [método](METODO.md) e não dispensam o teste no consumidor ([adoção](ADOCAO.md)). Os trechos usam DOM nativo; a mesma estrutura vale para qualquer stack.

## 1. Tela de consulta: busca, resultados e estados

**Quando usar:** o usuário informa um termo ou filtros e recebe uma lista de registros (consulta de processos, pedidos, pessoas). Não serve para busca global de site com sugestões em tempo real (combobox: siga o padrão Combobox da WAI-ARIA APG).

**Estrutura mínima** (exemplo executável: [consulta.html](../exemplos/consulta.html)):

```html
<h1>Consultar lotes</h1>
<search>  <!-- ou <form role="search"> onde <search> não for suportado -->
  <form id="busca" novalidate>
    <label for="termo">Código ou nome do lote</label>
    <p id="termo-ajuda">Ex.: L-1024 ou "parafusos".</p>
    <input id="termo" name="termo" type="search" aria-describedby="termo-ajuda" autocomplete="off">
    <p id="termo-erro" hidden></p>
    <button>Buscar</button>
  </form>
</search>
<div id="situacao" role="status" aria-atomic="true"></div>  <!-- existe desde o carregamento -->
<section aria-labelledby="titulo-resultados">
  <h2 id="titulo-resultados">Resultados</h2>
  <div id="resultados"></div>
</section>
```

**Estados a tratar** (um de cada vez na área de resultados; detalhes na receita 2):

| Estado | Área de resultados | Texto em `#situacao` | Foco |
| --- | --- | --- | --- |
| Inicial (sem busca) | orientação: o que pode ser buscado | vazio | não mover |
| Campo inválido | — (mantém o anterior) | — | volta ao campo; erro ligado por `aria-describedby` e `aria-invalid="true"` (WCAG 3.3.1/3.3.3) |
| Carregando | `esqueleto()` × N, `aria-busy="true"`; botão desabilitado contra duplo envio (FARO-055) | "Buscando "termo"…" (`indicador` visível ao lado, se útil) | permanece no botão/campo |
| Resultados | lista `<ul>` de `cartao()` com nível 3 | "N resultados para "termo"." | não mover |
| Nenhum resultado | mensagem + sugestão (outro termo, limpar filtros) + termo buscado | "Nenhum resultado para "termo"." | não mover |
| Erro | `alerta({ variante: 'erro', titulo: 'Erro: …' })` sem `role` + botão "Tentar novamente"; termo preservado (FARO-052) | "Erro: não foi possível buscar." | não mover; o botão de repetir fica logo após a mensagem |

Use `textContent`/DOM para exibir o termo e os dados (FARO-080). "Vazio" (nada cadastrado), "nenhum resultado" (filtro) e "sem permissão" têm textos diferentes (FARO-093).

**Celular:** formulário em uma coluna; rótulo acima do campo; botão com alvo ≥ 24×24 CSS px (recomendado 44×44); resultados em lista, nunca tabela com rolagem horizontal da página (se houver tabela, transforme cada linha em cartão abaixo de ~40rem ou role apenas a tabela com legenda, FARO-063); texto longo quebra (`overflow-wrap: anywhere`).

**Como verificar:** teste automatizado de cada estado (o [teste do navegador](../testes/navegador.mjs) cobre o exemplo); Tab: campo → buscar → resultados, sem armadilha; 320 CSS px sem rolagem horizontal; leitor de tela anuncia "Buscando…", a contagem e o erro sem mover foco; enviar vazio mostra o erro no campo; repetir após erro funciona. Registre como na receita 3.

## 2. Mensagens de estado: carregamento, vazio, erro e sucesso

**Quando usar:** sempre que o conteúdo muda sem recarregar a página ou mover o foco.

**Estados a tratar e o que cada um precisa ter:**

| Estado | Mostra | Ação oferecida | Anúncio |
| --- | --- | --- | --- |
| Carregando | `indicador` com rótulo específico; `esqueleto` se o formato é conhecido | cancelar, se a espera puder ser longa | "Carregando …" uma vez (não a cada segundo) |
| Vazio (nada existe) | explicação + o que fazer | criar/importar, se permitido | sim, se veio de ação do usuário |
| Nenhum resultado | termo/filtros usados + sugestão | limpar filtros, mudar termo | sim |
| Erro recuperável | causa compreensível, sem detalhe interno (FARO-083) | tentar novamente; dados preservados | sim (`role=status`; `urgente` só se exigir ação imediata) |
| Sem permissão | o que falta e com quem falar | — | sim |
| Sucesso | só depois da confirmação do servidor (FARO-054) | próximo passo | sim |

**Regras de anúncio (WCAG 4.1.3; técnica W3C ARIA22; APG Alert):**
- Crie **uma** região `role="status" aria-atomic="true"` quando a página carrega e só troque o texto dela. Nós com `role` criados junto com o texto podem não ser anunciados; ao inserir `alerta()` ou `indicador()` em outro lugar, remova o `role` deles e escreva a frase na região fixa.
- `role="alert"` (`alerta({ urgente: true })`) só para o que exige atenção imediata; nunca para progresso.
- Não mova o foco para mensagens de status. Mova o foco apenas quando o conteúdo onde o usuário estava deixou de existir (ex.: concluir um fluxo, como no [painel de exemplo](../exemplos/painel.mjs)), para um destino com `tabindex="-1"` e texto que explique o novo estado.
- Mensagens não somem sozinhas (WCAG 2.2.1/2.2.3) e não dependem só de cor (1.4.1).

**Celular:** a mensagem fica próxima da área afetada e visível sem rolar quando possível; a sobreposição não cobre controles ativos (WCAG 2.4.11: use `inert`).

**Como verificar:** forçar cada estado (dados fictícios, atraso e falha simulados); conferir texto, ação e anúncio com leitor de tela; conferir que esqueletos, sobreposições e `inert` são removidos em sucesso, erro e cancelamento.

## 3. Revisão de uma tela inteira

**Quando usar:** antes de entregar ou aceitar uma tela nova ou alterada (FARO-101/108), por pessoa ou agente.

**Estados a tratar:** todos os que a tela tem (receita 2), mais texto longo, dados vazios e falha de rede.

**Roteiro verificável** (registre SHA, navegador, viewport e resultado de cada linha; o que não foi feito fica como "não executado"):

| Verificação | Como | Critério |
| --- | --- | --- |
| Hierarquia | lista de cabeçalhos (DevTools/leitor) | um `h1`; níveis sem salto; títulos descrevem a seção (WCAG 1.3.1, 2.4.6) |
| Rótulos e instruções | ler cada campo | rótulo visível e permanente; erro diz o que corrigir (3.3.1–3.3.3) |
| Teclado | só Tab/Shift+Tab/Enter/Espaço/Esc | toda ação alcançável, ordem lógica, foco visível e não encoberto (2.1.1, 2.4.3, 2.4.7, 2.4.11) |
| Estreita | 320 CSS px (ou zoom 400% em 1280 px) | sem rolagem horizontal da página; nada essencial some (1.4.10, FARO-062) |
| Texto | zoom só de texto 200%; espaçamento 1.4.12 (linha 1,5, parágrafo 2×, letra 0,12em, palavra 0,16em) | sem corte nem sobreposição (1.4.4, 1.4.12) |
| Conteúdo longo | nomes de 80+ caracteres sem espaço, listas com 0, 1 e muitos itens | quebra sem estourar; estados vazios corretos |
| Contraste | tokens do consumidor | texto 4,5:1; texto grande e não textual 3:1 (1.4.3, 1.4.11) |
| Movimento | `prefers-reduced-motion: reduce` | animações não essenciais param (2.3.3 como boa prática; 2.2.2 para movimento > 5 s) |
| Anúncios | leitor de tela (NVDA, VoiceOver ou Orca) | estados da receita 2 anunciados sem mover foco (4.1.3) |
| Automático | axe-core ou equivalente | zero violações; **cobertura parcial**, não substitui as linhas acima (FARO-036) |

**Celular:** repetir teclado e anúncios no leitor de tela móvel quando o público usar celular; alvos ≥ 24×24 CSS px (2.5.8).

**Como verificar o próprio roteiro:** anexe as capturas a 320 px e 1280 px, a saída do axe e a lista de "não executado"; só então marque a tela como revisada — revisão não é aceite nem publicação (FARO-113).

## Referências

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) e [Understanding 4.1.3 Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
- [Técnica ARIA22: role=status](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA22)
- [WAI-ARIA APG: Alert](https://www.w3.org/WAI/ARIA/apg/patterns/alert/), [Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) e [Landmarks](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/)
