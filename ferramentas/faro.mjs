import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { buscar, itens } from './catalogo.mjs';

function main([comando, ...args]) {
  if (!comando || comando === '--help') {
    console.log('faro search [--funcao termo] [--familia nome] [--tecnologia nome] [--estado nome] [--formato json]\nlux show --id identificador [--formato json]');
    return;
  }
  if (comando !== 'search' && comando !== 'show') throw new Error('Comando desconhecido.');
  const chaves = comando === 'search' ? ['funcao', 'familia', 'tecnologia', 'estado'] : ['id'];
  const { values: { formato = 'texto', ...filtros } } = parseArgs({ args,
    options: Object.fromEntries([...chaves, 'formato'].map(chave => [chave, { type: 'string' }])) });
  if (!['texto', 'json'].includes(formato)) throw new Error('Formato inválido; use texto ou json.');
  if (Object.values(filtros).some(valor => !valor.trim())) throw new Error('Filtro vazio.');
  if (comando === 'show') {
    if (!filtros.id) throw new Error('Informe --id.');
    const item = itens.find(x => x.id === filtros.id);
    if (!item) throw new Error('Ficha inexistente.');
    const contrato = readFileSync(new URL('../' + item.ficha, import.meta.url), 'utf8');
    console.log(formato === 'json' ? JSON.stringify({ ...item, contrato }) : contrato);
    return;
  }
  const resultados = buscar(filtros);
  console.log(formato === 'json' ? JSON.stringify({ total: resultados.length, resultados }) :
    resultados.length ? resultados.map(x => [x.id, x.nome, x.tecnologia, x.estado, x.ficha].join(' · ')).join('\n') : 'Nenhum componente compatível encontrado.');
}
try { main(process.argv.slice(2)); }
catch (erro) { console.error(erro.message); process.exitCode = 2; }
