import { createServer } from 'node:http';
import { readFile, mkdtemp, rm } from 'node:fs/promises';
import { execFile, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import assert from 'node:assert/strict';

const browser = process.env.CHROME_BIN ?? ['google-chrome', 'chromium', 'chromium-browser']
  .find(bin => spawnSync(bin, ['--version'], { stdio: 'ignore' }).status === 0);
if (!browser) throw new Error('Chrome/Chromium não encontrado; configure CHROME_BIN.');
const arquivos = new Map([
  ['/exemplos/index.html', 'text/html; charset=utf-8'], ['/exemplos/painel.mjs', 'text/javascript'],
  ['/exemplos/painel.css', 'text/css'], ['/componentes/faro.mjs', 'text/javascript'],
  ['/componentes/faro.css', 'text/css'], ['/teste.mjs', 'text/javascript']
]);
const teste = [
  "import { alerta, etapas } from '/componentes/faro.mjs';",
  "const check=(ok, msg)=>{ if(!ok) throw new Error(msg); };",
  "try {",
  "const btn=document.getElementById('avancar');",
  "const aviso=document.getElementById('aviso');",
  "check(aviso.getAttribute('role')==='status' && aviso.textContent.includes('andamento'), 'estado inicial');",
  "check(document.querySelectorAll('.faro-etapas li').length===3, 'etapas');",
  "check(document.querySelector('.faro-esqueleto').getAttribute('aria-hidden')==='true', 'esqueleto');",
  "check(document.querySelector('.faro-sobreposicao .faro-indicador[role=status]'), 'sobreposição');",
  "check(getComputedStyle(document.querySelector('.faro-sobreposicao')).position==='absolute', 'CSS da sobreposição');",
  "check(document.documentElement.scrollWidth <= innerWidth, 'overflow horizontal');",
  "btn.focus(); check(document.activeElement===btn, 'foco inicial');",
  "btn.click(); check(document.querySelectorAll('.faro-etapas strong')[0].textContent==='Concluída', 'transição');",
  "btn.click(); btn.click(); check(btn.disabled && aviso.textContent.includes('Conferência concluída'), 'estado final');",
  "check(document.activeElement===aviso && !document.querySelector('.faro-sobreposicao'), 'foco e fim da carga');",
  "check(getComputedStyle(aviso.firstElementChild).color==='rgb(23, 100, 59)', 'token de sucesso');",
  "check(alerta({titulo:'Teste', mensagem:'Texto com sinais < >'}).querySelector('p').textContent==='Texto com sinais < >', 'texto preservado');",
  "try { etapas([{titulo:'Teste', estado:'indefinido'}]); throw Error('estado não rejeitado'); } catch (e) { check(e instanceof RangeError, 'validação de estado'); }",
  "document.body.dataset.teste='aprovado';",
  "} catch (err) { document.body.dataset.teste='falhou'; document.body.dataset.motivo=err.message; }"
].join('\n');

const perfil = await mkdtemp(join(tmpdir(), 'faro-browser-'));
const servidor = createServer(async (req, res) => {
  const path = req.url;
  if (!arquivos.has(path)) { res.writeHead(404).end(); return; }
  try {
    const conteudo = path === '/teste.mjs' ? teste : await readFile(new URL('..' + path, import.meta.url), 'utf8');
    res.writeHead(200, { 'Content-Type': arquivos.get(path) });
    res.end(path.endsWith('.html') ? conteudo.replace('</body>', '<script type="module" src="/teste.mjs"></script></body>') : conteudo);
  } catch { res.writeHead(500).end(); }
});
try {
  servidor.listen(0, '127.0.0.1');
  await once(servidor, 'listening');
  const { stdout } = await promisify(execFile)(browser, ['--headless', '--no-sandbox', '--disable-dev-shm-usage',
    '--disable-background-networking', '--no-first-run', '--disable-gpu', '--window-size=520,720',
    '--user-data-dir=' + perfil, '--dump-dom', 'http://127.0.0.1:' + servidor.address().port + '/exemplos/index.html'], { timeout: 30_000 });
  assert.match(stdout, /<body[^>]*data-teste="aprovado"/, stdout.match(/<body[^>]*>/)?.[0] ?? 'DOM indisponível');
  console.log('Navegador: composição, estados, CSS, foco e responsividade básica aprovados.');
} finally {
  servidor.close();
  await rm(perfil, { recursive:true, force:true, maxRetries:6, retryDelay:100 });
}
