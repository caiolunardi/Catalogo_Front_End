import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { itens } from './catalogo.mjs';
const base = new URL('../', import.meta.url);
const arquivos = [...new Set(['catalogo/itens.json',
  ...itens.flatMap(item => [item.implementacao, item.tema, item.ficha])])].sort();
const hash = arquivo => createHash('sha256').update(readFileSync(new URL(arquivo, base))).digest('hex');
const manifesto = arquivos.map(arquivo => hash(arquivo) + '  ' + arquivo).join('\n') + '\n';
const caminho = new URL('../catalogo/SHA256SUMS', import.meta.url);
if (process.argv[2] === '--gerar') writeFileSync(caminho, manifesto);
else if (readFileSync(caminho, 'utf8') !== manifesto) {
  console.error('Manifesto divergente. Revise as alterações e regenere com npm run index.');
  process.exitCode = 1;
} else console.log('Integridade do catálogo: OK.');
