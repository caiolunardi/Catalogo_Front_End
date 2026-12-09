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
  ['/componentes/faro.css', 'text/css'], ['/exemplos/consulta.html', 'text/html; charset=utf-8'],
  ['/exemplos/consulta.mjs', 'text/javascript'], ['/exemplos/consulta.css', 'text/css'],
  ['/teste-painel.mjs', 'text/javascript'], ['/teste-consulta.mjs', 'text/javascript'],
  ['/moldura.html', 'text/html; charset=utf-8']
]);
// O Chrome completo em modo headless não abre janela com menos de 500 px; larguras menores rodam num iframe
// com a largura exata (o viewport CSS do documento testado é o do iframe). Os testes gravam o resultado em top.
const moldura = alvo => '<!doctype html><html lang="pt-BR"><title>Moldura de teste</title><body style="margin:0">' +
  '<iframe title="Página testada" src="' + alvo.replace(/[&"<>]/g, c => '&#' + c.charCodeAt(0) + ';') +
  '" style="inline-size:' + new URL(alvo, 'http://local').searchParams.get('largura') + 'px;block-size:700px;border:0"></iframe>';
const testePainel = [
  "import { alerta, cartao, etapas, indicador, sobreposicao } from '/componentes/faro.mjs';",
  "const check=(ok, msg)=>{ if(!ok) throw new Error(msg); };",
  "const cenario=new URLSearchParams(location.search).get('cenario') ?? 'padrao';",
  "try {",
  "check(innerWidth===Number(new URLSearchParams(location.search).get('largura')), 'largura do viewport: ' + innerWidth);",
  "if (cenario==='estreito') {",
  "  const longo=' MinistérioFictícioDeConferênciaDeLotesExtremamenteLongosSemEspaçosNemHífens0123456789';",
  "  document.querySelector('h1').textContent+=longo;",
  "  document.querySelector('main').append(cartao({titulo:'Resultado'+longo, conteudo:etapas([{titulo:'Etapa'+longo, estado:'falhou'}])}),",
  "    alerta({titulo:'Erro'+longo, mensagem:'Mensagem'+longo, variante:'erro'}));",
  "}",
  "const giro=getComputedStyle(document.querySelector('.faro-giro')).animationName;",
  "check(cenario==='reduzido' ? giro==='none' : giro==='faro-girar', 'animação do indicador: ' + giro);",
  "const btn=document.getElementById('avancar');",
  "const aviso=document.getElementById('aviso');",
  "check(aviso.getAttribute('role')==='status' && aviso.textContent.includes('andamento'), 'estado inicial');",
  "check(document.querySelectorAll('#painel .faro-etapas li').length===3, 'etapas');",
  "check(document.querySelector('.faro-esqueleto').getAttribute('aria-hidden')==='true', 'esqueleto');",
  "check(document.querySelector('.faro-sobreposicao .faro-indicador[role=status]'), 'sobreposição');",
  "check(getComputedStyle(document.querySelector('.faro-sobreposicao')).position==='absolute', 'CSS da sobreposição');",
  "check(document.documentElement.scrollWidth <= innerWidth, 'overflow horizontal');",
  "btn.focus(); check(document.activeElement===btn, 'foco inicial');",
  "btn.click(); check(document.querySelectorAll('#painel .faro-etapas strong')[0].textContent==='Concluída', 'transição');",
  "btn.click(); btn.click(); check(btn.disabled && aviso.textContent.includes('Conferência concluída'), 'estado final');",
  "check(document.activeElement===aviso && !document.querySelector('.faro-sobreposicao'), 'foco e fim da carga');",
  "check(getComputedStyle(aviso.firstElementChild).color==='rgb(23, 100, 59)', 'token de sucesso');",
  "check(alerta({titulo:'Teste', mensagem:'Texto com sinais < >'}).querySelector('p').textContent==='Texto com sinais < >', 'texto preservado');",
  "try { etapas([{titulo:'Teste', estado:'indefinido'}]); throw Error('estado não rejeitado'); } catch (e) { check(e instanceof RangeError, 'validação de estado'); }",
  "const rejeita=(fn, tipo, msg)=>{ try { fn(); } catch (e) { check(e instanceof tipo, msg); return; } throw Error(msg + ': não rejeitou'); };",
  "rejeita(()=>cartao({conteudo:document.createElement('p')}), TypeError, 'cartão sem título');",
  "rejeita(()=>alerta({titulo:'  ', mensagem:'x'}), TypeError, 'alerta com título vazio');",
  "rejeita(()=>indicador({rotulo:''}), TypeError, 'indicador sem rótulo');",
  "rejeita(()=>sobreposicao({rotulo:' '}), TypeError, 'sobreposição sem rótulo');",
  "rejeita(()=>etapas([]), TypeError, 'etapas vazias');",
  "rejeita(()=>etapas([{estado:'pendente'}]), TypeError, 'etapa sem título');",
  "check(!alerta({titulo:'Só título'}).querySelector('p'), 'alerta sem parágrafo vazio');",
  "check(alerta({titulo:'Falha', variante:'erro', urgente:true}).getAttribute('role')==='alert', 'alerta urgente');",
  "top.document.body.dataset.teste='aprovado';",
  "} catch (err) { top.document.body.dataset.teste='falhou'; top.document.body.dataset.motivo=err.message; }"
].join('\n');

// Receita 1 (docs/RECEITAS.md): estados inicial, campo inválido, carregando, resultados, nenhum resultado, erro e repetição.
const testeConsulta = `
const check = (ok, msg) => { if (!ok) throw new Error(msg); };
const esperar = ms => new Promise(r => setTimeout(r, ms));
const $ = s => document.querySelector(s);
const params = new URLSearchParams(location.search);
async function ate(condicao, msg) { for (let i = 0; i < 100; i++) { if (condicao()) return; await esperar(20); } throw new Error(msg); }
async function buscarPor(texto) { $('#termo').value = texto; $('#busca').requestSubmit($('#buscar')); }
try {
  await ate(() => $('#resultados').textContent.includes('Digite'), 'estado inicial');
  check(innerWidth === Number(params.get('largura')), 'largura do viewport: ' + innerWidth);
  const situacao = $('#situacao');
  check(situacao.getAttribute('role') === 'status' && situacao.textContent === '', 'região viva presente e vazia');
  $('#buscar').focus(); await buscarPor('   ');
  check($('#termo').getAttribute('aria-invalid') === 'true' && !$('#termo-erro').hidden, 'erro do campo');
  check($('#termo').getAttribute('aria-describedby').split(' ').includes('termo-erro'), 'erro associado ao campo');
  check(document.activeElement === $('#termo'), 'foco volta ao campo inválido');
  if (params.get('cenario') === 'estreito') $('#termo').value = 'L-1';
  await buscarPor('parafusos');
  check($('#resultados').getAttribute('aria-busy') === 'true' && situacao.textContent.startsWith('Buscando'), 'carregando');
  check($('#resultados .faro-esqueleto') && !$('#resultados [role]'), 'esqueleto sem região viva duplicada');
  check($('#termo').getAttribute('aria-invalid') === null, 'erro do campo limpo');
  await buscarPor('outro'); // duplo envio ignorado
  await ate(() => !$('#resultados').hasAttribute('aria-busy'), 'fim do carregamento');
  check($('#resultados ul.lista > li h3') && situacao.textContent === '2 resultados para "parafusos".', 'resultados: ' + situacao.textContent);
  await buscarPor('inexistente-xyz');
  await ate(() => !$('#resultados').hasAttribute('aria-busy'), 'fim do carregamento 2');
  check(situacao.textContent.startsWith('Nenhum resultado') && $('#resultados .vazio'), 'nenhum resultado');
  $('#falhar').checked = true; await buscarPor('L-1024');
  await ate(() => !$('#resultados').hasAttribute('aria-busy'), 'fim do carregamento 3');
  const erro = $('#resultados .faro-alerta.faro-erro');
  check(erro && !erro.hasAttribute('role') && situacao.textContent.startsWith('Erro:'), 'erro');
  check($('#termo').value === 'L-1024', 'termo preservado após erro');
  const repetir = [...document.querySelectorAll('#resultados button')].find(b => b.textContent === 'Tentar novamente');
  repetir.focus(); repetir.click();
  check(document.activeElement === $('#buscar'), 'foco preservado ao repetir');
  await ate(() => !$('#resultados').hasAttribute('aria-busy'), 'fim do carregamento 4');
  check(situacao.textContent === '1 resultado para "L-1024".', 'repetição: ' + situacao.textContent);
  if (params.get('cenario') === 'estreito') {
    const longo = 'MinistérioFictícioDeConferênciaDeLotesExtremamenteLongosSemEspaçosNemHífens0123456789';
    $('#resultados h3').textContent += ' ' + longo; $('h1').textContent += ' ' + longo;
  }
  check(document.documentElement.scrollWidth <= innerWidth, 'overflow horizontal');
  top.document.body.dataset.teste = 'aprovado';
} catch (err) { top.document.body.dataset.teste = 'falhou'; top.document.body.dataset.motivo = err.message; }
`;
const testes = { '/teste-painel.mjs': testePainel, '/teste-consulta.mjs': testeConsulta };

// Cenários: padrão (520 px), estreito (320 CSS px com texto longo, WCAG 1.4.10) e movimento reduzido.
// Verificação automatizada parcial: não substitui teste manual nem leitor de tela.
const cenarios = [
  { nome: 'padrao', pagina: 'index', largura: 520, flags: [] },
  { nome: 'estreito', pagina: 'index', largura: 320, flags: [] },
  { nome: 'reduzido', pagina: 'index', largura: 520, flags: ['--force-prefers-reduced-motion'] },
  { nome: 'padrao', pagina: 'consulta', largura: 520, flags: [] },
  { nome: 'estreito', pagina: 'consulta', largura: 320, flags: [] }
];
const perfil = await mkdtemp(join(tmpdir(), 'faro-browser-'));
const servidor = createServer(async (req, res) => {
  const { pathname: path, searchParams } = new URL(req.url, 'http://local');
  if (!arquivos.has(path)) { res.writeHead(404).end(); return; }
  if (path === '/moldura.html') { res.writeHead(200, { 'Content-Type': arquivos.get(path) }).end(moldura(searchParams.get('alvo'))); return; }
  try {
    const conteudo = testes[path] ?? await readFile(new URL('..' + path, import.meta.url), 'utf8');
    const script = path.endsWith('consulta.html') ? '/teste-consulta.mjs' : '/teste-painel.mjs';
    res.writeHead(200, { 'Content-Type': arquivos.get(path) });
    res.end(path.endsWith('.html') ? conteudo.replace('</body>', '<script type="module" src="' + script + '"></script></body>') : conteudo);
  } catch { res.writeHead(500).end(); }
});
try {
  servidor.listen(0, '127.0.0.1');
  await once(servidor, 'listening');
  for (const { nome, pagina, largura, flags } of cenarios) {
    const origem = 'http://127.0.0.1:' + servidor.address().port;
    const alvo = '/exemplos/' + pagina + '.html?cenario=' + nome + '&largura=' + largura + '&atraso=50';
    const url = origem + (largura < 500 ? '/moldura.html?alvo=' + encodeURIComponent(alvo) : alvo);
    let stdout = '';
    try {
      ({ stdout } = await promisify(execFile)(browser, ['--headless', '--no-sandbox', '--disable-dev-shm-usage',
        '--disable-background-networking', '--no-first-run', '--disable-gpu', '--window-size=' + Math.max(largura, 520) + ',800', ...flags,
        '--virtual-time-budget=10000',
        '--user-data-dir=' + perfil, '--dump-dom', url], { timeout: 30_000 }));
    } catch (erro) { stdout = erro.stdout ?? ''; }
    assert.match(stdout, /<body[^>]*data-teste="aprovado"/, '[' + pagina + '/' + nome + '] ' + (stdout.match(/<body[^>]*>/)?.[0] ??
      'o navegador "' + browser + '" não devolveu o DOM em 30 s. Se ele trava em --dump-dom, aponte CHROME_BIN para outro ' +
      'Chrome/Chromium (por exemplo, chrome-headless-shell).'));
    console.log('Navegador [' + pagina + '/' + nome + ', ' + largura + ' CSS px]: aprovado.');
  }
  console.log('Painel e consulta: composição, estados, CSS, foco, 320 CSS px com texto longo e movimento reduzido — ' +
    'verificação automatizada parcial aprovada (não é conformidade WCAG).');
} finally {
  servidor.close();
  await rm(perfil, { recursive:true, force:true, maxRetries:6, retryDelay:100 });
}
