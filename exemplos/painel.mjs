import { alerta, cartao, esqueleto, sobreposicao, etapas } from '../componentes/faro.mjs';

const titulos = ['Receber lote', 'Conferir itens', 'Finalizar conferência'];
const aviso = document.querySelector('#aviso');
const painel = document.querySelector('#painel');
const carga = document.querySelector('#carga');
const avancar = document.querySelector('#avancar');
let atual = 0;
function renderizar() {
  const fim = atual === titulos.length;
  const mensagem = alerta({ titulo: fim ? 'Conferência concluída' : 'Conferência em andamento',
    mensagem: fim ? 'Todas as etapas fictícias foram concluídas.' : 'Acompanhe ou avance a etapa em andamento.',
    variante: fim ? 'sucesso' : 'info' });
  mensagem.removeAttribute('role');
  aviso.replaceChildren(mensagem);
  painel.replaceChildren(cartao({ titulo: 'Etapas do lote', conteudo: etapas(titulos.map((titulo, indice) =>
    ({ titulo, estado: indice < atual ? 'concluida' : indice === atual ? 'executando' : 'pendente' }))) }));
  carga.replaceChildren(...(fim ? [] : [esqueleto(), sobreposicao({ rotulo: 'Lote em processamento' })]));
  carga.hidden = fim;
  avancar.disabled = fim;
  if (fim) { aviso.tabIndex = -1; aviso.focus(); }
}
avancar.addEventListener('click', () => {
  if (atual < titulos.length) { atual += 1; renderizar(); }
});
renderizar();
