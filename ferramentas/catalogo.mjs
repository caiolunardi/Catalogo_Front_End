import { readFileSync } from 'node:fs';
export const itens = JSON.parse(readFileSync(new URL('../catalogo/itens.json', import.meta.url), 'utf8'));
export const normalizar = texto => texto.normalize('NFD').replace(/\p{M}/gu, '').trim().toLowerCase().replace(/\s+/g, ' ');
// Termos aceitos para --funcao: nome, sinônimos, ID e ID sem o prefixo do catálogo (ex.: esqueleto).
// A comparação continua exata após normalização; tecnologia, família e estado nunca são alargados.
const termos = item => [item.nome, ...item.sinonimos, item.id, item.id.replace(/^faro-/, '')];
export function buscar({ funcao, tecnologia, familia, estado } = {}) {
  return itens.filter(item =>
    (!funcao || termos(item).some(nome => normalizar(nome) === normalizar(funcao))) &&
    (!tecnologia || normalizar(item.tecnologia) === normalizar(tecnologia)) &&
    (!familia || normalizar(item.familia) === normalizar(familia)) &&
    (!estado || normalizar(item.estado) === normalizar(estado)));
}
export function indice() {
  const familias = [...new Set(itens.map(item => item.familia))].sort();
  const linhas = ['# Índice de componentes', '', 'Arquivo gerado: rode npm run index depois de editar itens.json.', '',
    'Caminho: família → ficha → contrato → implementação. Filtre por tecnologia se usar a CLI.', ''];
  for (const familia of familias) {
    linhas.push('## ' + familia, '');
    for (const item of itens.filter(x => x.familia === familia)) {
      linhas.push('- [' + item.nome + '](' + item.ficha.replace(/^catalogo\//, '') + ') · ' + item.id + ' · ' + item.tecnologia + ' · ' + item.estado +
        ' · busca também por: ' + item.sinonimos.join(', '));
    }
    linhas.push('');
  }
  return linhas.join('\n');
}
