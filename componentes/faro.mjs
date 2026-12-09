function criar(tag, classe, texto) {
  const no = document.createElement(tag);
  if (classe) no.className = classe;
  if (texto !== undefined) no.textContent = texto;
  return no;
}

export function alerta({ titulo, mensagem, variante = 'info', urgente = false }) {
  if (!['info', 'sucesso', 'aviso', 'erro'].includes(variante)) throw new RangeError('Variante inválida.');
  const caixa = criar('div', 'faro-alerta faro-' + variante);
  caixa.setAttribute('role', urgente ? 'alert' : 'status');
  caixa.append(criar('strong', '', titulo), criar('p', '', mensagem));
  return caixa;
}

export function cartao({ titulo, conteudo, nivel = 2 }) {
  if (!Number.isInteger(nivel) || nivel < 2 || nivel > 6) throw new RangeError('Nível de título inválido.');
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
  const lista = criar('ol', 'faro-etapas');
  for (const { titulo, estado } of itens) {
    if (!nomesEstado.has(estado)) throw new RangeError('Estado de etapa inválido.');
    const no = criar('li');
    no.append(criar('span', '', titulo), criar('strong', '', nomesEstado.get(estado)));
    lista.append(no);
  }
  return lista;
}
