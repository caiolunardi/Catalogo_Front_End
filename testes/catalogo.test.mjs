import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, rmSync, appendFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { itens, buscar, indice } from '../ferramentas/catalogo.mjs';
const raiz = new URL('../', import.meta.url);
const ler = caminho => readFileSync(new URL(caminho, raiz), 'utf8');
const cli = (...args) => spawnSync(process.execPath, ['ferramentas/faro.mjs', ...args],
  { cwd: fileURLToPath(raiz), encoding: 'utf8' });

test('índice versionado reflete a fonte canônica', () => assert.equal(ler('catalogo/INDICE.md'), indice()));
test('fichas têm ID único, contrato, referência e exportação real', async () => {
  assert.ok(itens.length > 0);
  assert.equal(new Set(itens.map(x => x.id)).size, itens.length);
  assert.equal(new Set(itens.map(x => x.ficha)).size, itens.length);
  for (const item of itens) {
    assert.match(item.id, /^faro-[a-z-]+$/);
    assert.equal(item.estado, 'experimental');
    assert.match(item.versao, /^\d+\.\d+\.\d+$/);
    assert.ok(item.origem && item.ambiente && item.sinonimos.length);
    assert.ok(Array.isArray(item.dependencias));
    assert.ok(ler(item.ficha).includes(item.id));
    assert.ok(ler(item.ficha).includes('versão: ' + item.versao), item.id + ': versão da ficha diverge de itens.json');
    assert.match(ler(item.ficha), /## Contrato/);
    // FARO-020: a ficha documenta API, uso/não uso e acessibilidade, com a assinatura do export real.
    for (const secao of ['## API', '## Quando usar', '## Acessibilidade e estados', '## Evidência e limites'])
      assert.ok(ler(item.ficha).includes(secao), item.id + ': falta ' + secao);
    assert.ok(ler(item.ficha).includes('import { ' + item.exportacao + ' }'), item.id + ': exemplo de importação');
    assert.ok(ler(item.ficha).includes(item.exportacao + '('), item.id + ': assinatura');
    assert.ok(existsSync(new URL(item.tema, raiz)));
    assert.equal(typeof (await import(new URL(item.implementacao, raiz)))[item.exportacao], 'function');
  }
});
test('busca sem acento, por sinônimo e família', () => {
  assert.deepEqual(buscar({funcao:'  CARTAO '}).map(x => x.id), ['faro-cartao']);
  assert.deepEqual(buscar({funcao:'aviso', familia:'feedback'}).map(x => x.id), ['faro-alerta']);
});
test('busca encontra a peça pelo nome curto, ID e termos de estado', () => {
  const ids = funcao => buscar({ funcao }).map(x => x.id);
  for (const [termo, id] of [['esqueleto','faro-esqueleto'], ['etapas','faro-etapas'], ['indicador','faro-indicador'],
    ['faro-sobreposicao','faro-sobreposicao'], ['erro','faro-alerta'], ['Sucesso','faro-alerta'], ['loading','faro-indicador'],
    ['carregando','faro-indicador']]) assert.deepEqual(ids(termo), [id], termo);
  assert.deepEqual(ids('carregamento').sort(), ['faro-esqueleto', 'faro-indicador', 'faro-sobreposicao']);
  assert.deepEqual(ids('busca'), []);
  assert.deepEqual(ids('esquel'), [], 'sem correspondência parcial');
  assert.deepEqual(buscar({ funcao:'esqueleto', tecnologia:'react' }), []);
});
test('incompatibilidade nunca alarga o filtro', () => {
  assert.deepEqual(buscar({funcao:'aviso', tecnologia:'outra-stack'}), []);
  assert.deepEqual(buscar({estado:'homologado'}), []);
});
test('CLI retorna ficha e busca em JSON', () => {
  const show = cli('show', '--id', 'faro-alerta', '--formato', 'json');
  assert.equal(show.status, 0, show.stderr);
  assert.match(JSON.parse(show.stdout).contrato, /Variantes/);
  const zero = cli('search', '--funcao', 'não existe', '--formato', 'json');
  assert.equal(zero.status, 0);
  assert.deepEqual(JSON.parse(zero.stdout), { total:0, resultados:[] });
  const texto = cli('search', '--funcao', 'busca');
  assert.equal(texto.status, 0);
  assert.match(texto.stdout, /Nenhum componente compatível encontrado\.\n.*docs\/RECEITAS\.md.*docs\/ADOCAO\.md/s);
  const incompativel = cli('search', '--funcao', 'aviso', '--tecnologia', 'react');
  assert.match(incompativel.stdout, /compatível com esses filtros \(função, família, tecnologia ou estado\)/);
  assert.doesNotMatch(incompativel.stdout, /faro-alerta/);
});
test('CLI rejeita ID ausente, opções desconhecidas e filtros vazios', () => {
  for (const args of [['show'], ['show','--id','inexistente'], ['search','--desconhecida'],
    ['search','--funcao',' '], ['search','--formato','xml']]) assert.equal(cli(...args).status, 2);
});
test('documentação não tem referências relativas quebradas', () => {
  for (const path of ['README.md','AGENTS.md','docs/METODO.md','docs/ADOCAO.md','docs/REVISAO.md','docs/RECEITAS.md','catalogo/INDICE.md',
    ...readdirSync(new URL('catalogo/fichas/', raiz)).map(x => 'catalogo/fichas/' + x)]) {
    for (const match of ler(path).matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(?:[a-z]+:|#)/i.test(match[1])) continue;
      const link = match[1].split('#')[0];
      assert.ok(existsSync(new URL(link, new URL(path, raiz))), path + ': ' + link);
    }
  }
});

test('tokens de texto no tema padrão têm contraste mínimo de 4,5:1', () => {
  const tokens = Object.fromEntries([...ler('componentes/faro.css').matchAll(/--faro-([a-z]+):\s*#([0-9a-f]{3}(?:[0-9a-f]{3})?);/g)]
    .map(([,nome,hex]) => [nome, hex.length === 3 ? [...hex].map(x => x+x).join('') : hex]));
  function luminancia(hex) {
    return hex.match(/../g).map(x => parseInt(x,16)/255)
      .map(x => x <= .04045 ? x/12.92 : ((x+.055)/1.055)**2.4)
      .reduce((s,x,i) => s+x*[.2126,.7152,.0722][i],0);
  }
  const razao = (a, b) => { const par = [luminancia(tokens[a]), luminancia(tokens[b])]; return (Math.max(...par)+.05)/(Math.min(...par)+.05); };
  for (const [texto,fundo] of [['texto','fundo'],['texto','painel'], ...['info','sucesso','aviso','erro'].map(x => [x,'painel'])])
    assert.ok(razao(texto, fundo) >= 4.5, texto+'/'+fundo);
  // FARO-033 / WCAG 1.4.11: bordas e marcas não textuais significativas pedem 3:1.
  for (const [linha,fundo] of [['linha','painel'],['linha','fundo'], ...['info','sucesso','aviso','erro'].map(x => [x,'fundo'])])
    assert.ok(razao(linha, fundo) >= 3, linha+'/'+fundo+' (não textual)');
});

test('CLI: ajuda usa somente o nome FARO e aceita -h', () => {
  for (const args of [['--help'], ['-h'], []]) {
    const ajuda = cli(...args);
    assert.equal(ajuda.status, 0);
    assert.match(ajuda.stdout, /^faro search .*\nfaro show --id/m);
  }
});

test('identidade: nenhum identificador do nome antigo em arquivos ativos', () => {
  // Nome antigo isolado, como prefixo (x-, --x, .x), em camelCase ou em nome de arquivo.
  // Palavras comuns que apenas contêm a sequência (fluxo, luxo) não são falhas.
  const antigo = /(?<!\p{L})[lL][uU][xX](?!\p{Ll})|(?<=\p{Ll})L[uU][xX](?!\p{Ll})/u;
  // Escapes literais (\n, \t) contam como separadores.
  const temAntigo = texto => antigo.test(texto.replace(/\\[nrt]/g, ' '));
  const ignorar = new Set(['.git', 'node_modules', 'docs/auditoria']); // a auditoria preserva o registro histórico
  const achados = [];
  const visitar = relativo => {
    for (const entrada of readdirSync(new URL(relativo || './', raiz), { withFileTypes: true })) {
      const caminho = relativo + entrada.name;
      if (ignorar.has(caminho)) continue;
      if (temAntigo(entrada.name)) achados.push(caminho + ' (nome)');
      if (entrada.isDirectory()) visitar(caminho + '/');
      else ler(caminho).split('\n').forEach((linha, i) => { if (temAntigo(linha)) achados.push(caminho + ':' + (i + 1)); });
    }
  };
  visitar('');
  assert.deepEqual(achados, []);
  const n = 'l' + 'ux', N = 'L' + 'ux'; // montado para não acusar este próprio arquivo
  for (const amostra of [n + ' show', 'faro-' + n, '--' + n + '-cor', '.' + n, n + 'Case', 'tema' + N,
    N.toUpperCase() + ' CI', 'json]\\n' + n + ' show']) assert.ok(temAntigo(amostra), amostra);
  for (const comum of ['fluxo', 'fluxos críticos', 'luxo', 'Fluxograma']) assert.ok(!temAntigo(comum), comum);
});

test('manifesto rejeita arquivo coberto alterado', () => {
  const copia = mkdtempSync(join(tmpdir(), 'faro-manifesto-'));
  try {
    for (const pasta of ['catalogo', 'componentes', 'ferramentas']) cpSync(new URL(pasta, raiz), join(copia, pasta), { recursive: true });
    const rodar = () => spawnSync(process.execPath, ['ferramentas/integridade.mjs'], { cwd: copia, encoding: 'utf8' });
    assert.equal(rodar().status, 0);
    appendFileSync(join(copia, 'componentes/faro.css'), '\n/* alteração não registrada */\n');
    const alterado = rodar();
    assert.equal(alterado.status, 1);
    assert.match(alterado.stderr, /Manifesto divergente/);
  } finally { rmSync(copia, { recursive: true, force: true }); }
});
