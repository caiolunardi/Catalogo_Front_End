function criar(tag, classe, texto) {
  const no = document.createElement(tag);
  if (classe) no.className = classe;
  if (texto !== undefined) no.textContent = texto;
  return no;
}

// Textos obrigatórios não podem gerar título, rótulo ou estado vazios (WCAG 1.3.1 e 2.4.6).
function exigirTexto(valor, campo) {
  if (typeof valor !== 'string' || !valor.trim()) throw new TypeError('Informe ' + campo + ' com texto não vazio.');
  return valor;
}

export function alerta({ titulo, mensagem, variante = 'info', urgente = false }) {
  if (!['info', 'sucesso', 'aviso', 'erro'].includes(variante)) throw new RangeError('Variante inválida.');
  exigirTexto(titulo, 'titulo');
  if (mensagem !== undefined) exigirTexto(mensagem, 'mensagem');
  const caixa = criar('div', 'faro-alerta faro-' + variante);
  caixa.setAttribute('role', urgente ? 'alert' : 'status');
  caixa.append(criar('strong', '', titulo));
  if (mensagem !== undefined) caixa.append(criar('p', '', mensagem));
  return caixa;
}

export function cartao({ titulo, conteudo, nivel = 2 }) {
  if (!Number.isInteger(nivel) || nivel < 2 || nivel > 6) throw new RangeError('Nível de título inválido.');
  exigirTexto(titulo, 'titulo');
  if (!(conteudo instanceof Node)) throw new TypeError('Forneça um nó como conteúdo.');
  const caixa = criar('div', 'faro-cartao');
  caixa.append(criar('h' + nivel, '', titulo), conteudo);
  return caixa;
}

function giro() {
  const no = criar('span', 'faro-giro');
  no.setAttribute('aria-hidden', 'true');
  return no;
}

export function indicador({ rotulo = 'Carregando' } = {}) {
  exigirTexto(rotulo, 'rotulo');
  const no = criar('span', 'faro-indicador');
  no.setAttribute('role', 'status');
  no.append(giro(), criar('span', '', rotulo));
  return no;
}

export function esqueleto() {
  const no = criar('div', 'faro-esqueleto');
  no.setAttribute('aria-hidden', 'true');
  return no;
}

export function sobreposicao({ rotulo = 'Processando' } = {}) {
  const no = criar('div', 'faro-sobreposicao');
  no.append(indicador({ rotulo }));
  return no;
}

const nomesEstado = new Map([['pendente','Pendente'], ['executando','Em andamento'],
  ['concluida','Concluída'], ['falhou','Falhou']]);

export function etapas(itens) {
  if (!Array.isArray(itens) || !itens.length) throw new TypeError('Forneça ao menos uma etapa.');
  const lista = criar('ol', 'faro-etapas');
  for (const { titulo, estado } of itens) {
    if (!nomesEstado.has(estado)) throw new RangeError('Estado de etapa inválido.');
    exigirTexto(titulo, 'titulo da etapa');
    const no = criar('li');
    no.append(criar('span', '', titulo), criar('strong', '', nomesEstado.get(estado)));
    lista.append(no);
  }
  return lista;
}
