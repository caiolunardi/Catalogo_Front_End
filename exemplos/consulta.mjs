import { alerta, cartao, esqueleto, indicador } from '../componentes/faro.mjs';

// Dados fictícios. A busca simula a rede com atraso (?atraso=ms) e falha opcional.
const lotes = [
  { codigo: 'L-1024', nome: 'Parafusos sextavados', situacao: 'Conferido' },
  { codigo: 'L-1025', nome: 'Porcas de travamento', situacao: 'Em conferência' },
  { codigo: 'L-2048', nome: 'Arruelas lisas', situacao: 'Aguardando recebimento' },
  { codigo: 'L-3001', nome: 'Parafusos para madeira', situacao: 'Conferido' }
];
const atraso = Number(new URLSearchParams(location.search).get('atraso') ?? 600);
const $ = seletor => document.querySelector(seletor);
const [form, termo, erroCampo, falhar, buscar, situacao, area] =
  ['#busca', '#termo', '#termo-erro', '#falhar', '#buscar', '#situacao', '#resultados'].map($);
const normalizar = texto => texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
let buscando = false;

function paragrafo(texto) { const p = document.createElement('p'); p.textContent = texto; return p; }
function anunciar(texto) { situacao.textContent = texto; } // região viva existe desde o carregamento

function consultar(texto) {
  return new Promise((resolver, rejeitar) => setTimeout(() => {
    if (falhar.checked) { falhar.checked = false; rejeitar(new Error('Falha simulada')); return; }
    resolver(lotes.filter(l => normalizar(l.codigo + ' ' + l.nome).includes(normalizar(texto))));
  }, atraso));
}

function marcarErroCampo(mensagem) {
  erroCampo.textContent = mensagem;
  erroCampo.hidden = !mensagem;
  if (mensagem) termo.setAttribute('aria-invalid', 'true'); else termo.removeAttribute('aria-invalid');
  termo.setAttribute('aria-describedby', mensagem ? 'termo-ajuda termo-erro' : 'termo-ajuda');
}

function inicial() {
  area.replaceChildren(paragrafo('Digite um código (ex.: L-1024) ou parte do nome para consultar os lotes fictícios.'));
}

function carregando(texto) {
  const status = indicador({ rotulo: 'Buscando "' + texto + '"…' });
  status.removeAttribute('role'); // o anúncio vai para #situacao
  area.replaceChildren(status, esqueleto(), esqueleto(), esqueleto());
  area.setAttribute('aria-busy', 'true');
}

function resultados(texto, itens) {
  if (!itens.length) {
    const vazio = document.createElement('div');
    vazio.className = 'vazio';
    vazio.append(paragrafo('Nenhum lote corresponde a "' + texto + '".'),
      paragrafo('Confira o código, tente parte do nome ou outro termo.'));
    area.replaceChildren(vazio);
    anunciar('Nenhum resultado para "' + texto + '".');
    return;
  }
  const lista = document.createElement('ul');
  lista.className = 'lista';
  for (const lote of itens) {
    const li = document.createElement('li');
    li.append(cartao({ titulo: lote.codigo + ' · ' + lote.nome, nivel: 3, conteudo: paragrafo('Situação: ' + lote.situacao) }));
    lista.append(li);
  }
  area.replaceChildren(lista);
  anunciar(itens.length + (itens.length === 1 ? ' resultado' : ' resultados') + ' para "' + texto + '".');
}

function erro() {
  const aviso = alerta({ variante: 'erro', titulo: 'Erro: não foi possível consultar os lotes.',
    mensagem: 'Seu termo foi mantido. Verifique a conexão e tente novamente.' });
  aviso.removeAttribute('role');
  const repetir = document.createElement('button');
  repetir.type = 'button';
  repetir.textContent = 'Tentar novamente';
  repetir.addEventListener('click', () => { buscar.focus(); form.requestSubmit(buscar); });
  area.replaceChildren(aviso, repetir);
  anunciar('Erro: não foi possível consultar os lotes. Tente novamente.');
}

form.addEventListener('submit', async evento => {
  evento.preventDefault();
  if (buscando) return; // evita duplo envio sem tirar o foco do botão
  const texto = termo.value.trim();
  if (!texto) { marcarErroCampo('Erro: informe um código ou parte do nome.'); termo.focus(); return; }
  marcarErroCampo('');
  buscando = true;
  buscar.setAttribute('aria-disabled', 'true');
  carregando(texto);
  anunciar('Buscando "' + texto + '"…');
  try { resultados(texto, await consultar(texto)); }
  catch { erro(); }
  finally { buscando = false; buscar.removeAttribute('aria-disabled'); area.removeAttribute('aria-busy'); }
});

inicial();
