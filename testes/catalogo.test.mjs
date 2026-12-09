import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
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
    assert.match(ler(item.ficha), /## Contrato/);
    assert.ok(existsSync(new URL(item.tema, raiz)));
    assert.equal(typeof (await import(new URL(item.implementacao, raiz)))[item.exportacao], 'function');
  }
});
test('busca sem acento, por sinônimo e família', () => {
  assert.deepEqual(buscar({funcao:'  CARTAO '}).map(x => x.id), ['faro-cartao']);
  assert.deepEqual(buscar({funcao:'aviso', familia:'feedback'}).map(x => x.id), ['faro-alerta']);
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
});
test('CLI rejeita ID ausente, opções desconhecidas e filtros vazios', () => {
  for (const args of [['show'], ['show','--id','inexistente'], ['search','--desconhecida'],
    ['search','--funcao',' '], ['search','--formato','xml']]) assert.equal(cli(...args).status, 2);
});
test('documentação não tem referências relativas quebradas', () => {
  for (const path of ['README.md','AGENTS.md','docs/METODO.md','docs/ADOCAO.md','docs/REVISAO.md','catalogo/INDICE.md',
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
  for (const [texto,fundo] of [['texto','fundo'],['texto','painel'], ...['info','sucesso','aviso','erro'].map(x => [x,'painel'])]) {
    const par = [luminancia(tokens[texto]),luminancia(tokens[fundo])];
    assert.ok((Math.max(...par)+.05)/(Math.min(...par)+.05) >= 4.5, texto+'/'+fundo);
  }
});
