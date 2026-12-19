// Gera o cartão de compartilhamento (Open Graph) em public/img/cartao-compartilhamento.jpg
// Uso: node scripts/gerar-cartao.mjs   (precisa do Playwright com Chromium instalado)
// 1200×630 é o tamanho que WhatsApp, LinkedIn, Facebook e X usam para o cartão grande.
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';

// Playwright fica fora das dependências do site: carregado via require (aceita instalação global)
const { chromium } = createRequire(import.meta.url)('playwright');
const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const arq = (p) => pathToFileURL(resolve(raiz, p)).href;
const logo = readFileSync(resolve(raiz, 'src/assets/logo-horizontal.svg'), 'utf8')
  .replace(/<\?xml[^>]*>/, '')
  .replace('<svg ', '<svg class="logo" ');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Cormorant; font-weight: 500; src: url(${arq('node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2')}); }
@font-face { font-family: Cormorant; font-style: italic; font-weight: 400; src: url(${arq('node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-italic.woff2')}); }
@font-face { font-family: Montserrat; font-weight: 100 900; src: url(${arq('node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2')}); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #061f16; color: #e4ece7; overflow: hidden; position: relative; font-family: Montserrat, sans-serif; }
.foto { position: absolute; inset: 0 0 0 auto; width: 500px; background: url(${arq('public/img/hero-predio.webp')}) center / cover; }
.foto::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, #061f16 0%, rgb(6 31 22 / .55) 38%, rgb(6 31 22 / .1) 100%); }
.texto { position: absolute; left: 80px; top: 72px; bottom: 72px; width: 640px; display: flex; flex-direction: column; justify-content: space-between; }
.logo { width: 330px; height: auto; color: #e4ece7; }
h1 { font-family: Cormorant, serif; font-weight: 500; font-size: 84px; line-height: 1; letter-spacing: -.01em; }
h1 em { font-style: italic; font-weight: 400; color: #9fc4b0; }
.sub { margin-top: 26px; font-size: 22px; font-weight: 400; color: rgb(228 236 231 / .75); letter-spacing: .01em; }
.dominio { font-size: 18px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: rgb(228 236 231 / .6); }
.dominio::before { content: ''; display: inline-block; width: 36px; height: 1px; background: currentColor; vertical-align: middle; margin-right: 14px; }
</style></head><body>
<div class="foto"></div>
<div class="texto">
  ${logo}
  <div><h1>Todo problema<br>é uma <em>oportunidade.</em></h1>
  <p class="sub">Advocacia cível e empresarial em Fortaleza</p></div>
  <p class="dominio">fontelesemelo.adv.br</p>
</div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
// abre como arquivo (file://) para o navegador poder ler fontes e foto locais
const tmp = mkdtempSync(resolve(tmpdir(), 'cartao-'));
writeFileSync(resolve(tmp, 'cartao.html'), html);
await page.goto(pathToFileURL(resolve(tmp, 'cartao.html')).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const saida = resolve(raiz, 'public/img/cartao-compartilhamento.jpg');
await page.screenshot({ path: saida, type: 'jpeg', quality: 88 });
await browser.close();
rmSync(tmp, { recursive: true, force: true });
console.log('gerado:', saida);
