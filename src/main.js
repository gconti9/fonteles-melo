// Fonteles & Melo: interações e animações.
// Regras: só transform/opacity, um único rAF (ticker do GSAP), nada de listener de scroll.

import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource-variable/montserrat/index.css';
import './style.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

import logoHorizontal from './assets/logo-horizontal.svg?raw';
import logoMonograma from './assets/logo-monograma.svg?raw';
import mapaSvg from './assets/mapa-brasil.svg?raw';
import iPlus from '@phosphor-icons/core/assets/light/plus-light.svg?raw';
import iArrow from '@phosphor-icons/core/assets/light/arrow-up-right-light.svg?raw';
import iPhone from '@phosphor-icons/core/assets/light/phone-light.svg?raw';
import iMail from '@phosphor-icons/core/assets/light/envelope-simple-light.svg?raw';
import iPin from '@phosphor-icons/core/assets/light/map-pin-light.svg?raw';
import iInsta from '@phosphor-icons/core/assets/light/instagram-logo-light.svg?raw';
import iLinkedin from '@phosphor-icons/core/assets/light/linkedin-logo-light.svg?raw';

window.__fm = true;
gsap.registerPlugin(ScrollTrigger, SplitText);

const WHATSAPP = '558530222191'; // (85) 3022-2191, confirmado em 19/12/2026
const html = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const EASE = 'expo.out';

/* ---------- Ícones e logos (SVG inline, herdam a cor) ---------- */

const icons = {
  plus: iPlus, 'arrow-up-right': iArrow, phone: iPhone, 'envelope-simple': iMail,
  'map-pin': iPin, 'instagram-logo': iInsta, 'linkedin-logo': iLinkedin,
};
document.querySelectorAll('[data-icon]').forEach((el) => {
  el.insertAdjacentHTML('beforeend', icons[el.dataset.icon] || '');
  el.querySelector('svg')?.setAttribute('aria-hidden', 'true');
});
const logos = { horizontal: logoHorizontal, monograma: logoMonograma };
document.querySelectorAll('[data-logo]').forEach((el, i) => {
  // Os SVGs exportados repetem ids (clip_1, clip_2...): prefixa por instância
  // para um logo não usar o recorte do outro.
  el.innerHTML = logos[el.dataset.logo]
    .replace(/id="([^"]+)"/g, `id="l${i}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#l${i}-$1)`);
  const svg = el.querySelector('svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
});
document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

/* ---------- Rolagem suave (Lenis no relógio do GSAP) ---------- */

let lenis = null;
if (!reduce) {
  lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

const navH = () => parseFloat(getComputedStyle(html).getPropertyValue('--nav-h')) || 72;
function goTo(target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  const offset = el.id === 'inicio' ? 0 : -navH() + 1;
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.4 });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset });
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  if (id.length < 2) return;
  e.preventDefault();
  closeMenu();
  goTo(id);
  history.replaceState(null, '', id);
});

/* ---------- Menu mobile ---------- */

const nav = document.querySelector('[data-nav]');
const menu = document.querySelector('[data-menu]');
const toggle = document.querySelector('[data-menu-toggle]');

// View Transitions API (quando o navegador tem): o menu entra como uma troca de cena
const withTransition = (fn) => (!reduce && document.startViewTransition ? document.startViewTransition(fn) : fn());

function openMenu() {
  withTransition(() => { menu.hidden = false; });
  toggle.setAttribute('aria-expanded', 'true');
  toggle.querySelector('.sr-only').textContent = 'Fechar menu';
  nav.classList.add('menu-open');
  // com o menu aberto, o teclado e o leitor de tela não alcançam a página por trás
  document.querySelectorAll('.skip, main, footer').forEach((el) => (el.inert = true));
  lenis?.stop();
  if (!reduce) gsap.fromTo(menu.querySelectorAll('a'), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.05, ease: EASE });
}
function closeMenu() {
  if (menu.hidden) return;
  withTransition(() => { menu.hidden = true; });
  toggle.setAttribute('aria-expanded', 'false');
  toggle.querySelector('.sr-only').textContent = 'Abrir menu';
  nav.classList.remove('menu-open');
  document.querySelectorAll('.skip, main, footer').forEach((el) => (el.inert = false));
  lenis?.start();
}
toggle.addEventListener('click', () => (menu.hidden ? openMenu() : closeMenu()));
document.addEventListener('keydown', (e) => e.key === 'Escape' && closeMenu());

/* ---------- Navegação: some ao descer, volta ao subir ---------- */

ScrollTrigger.create({
  start: 0,
  end: 'max',
  onUpdate(self) {
    const y = self.scroll();
    nav.classList.toggle('is-solid', y > 40);
    if (nav.classList.contains('menu-open')) return;
    nav.classList.toggle('is-hidden', self.direction === 1 && y > window.innerHeight * 0.6);
  },
});
// O recálculo do ScrollTrigger (ao abrir uma área, redimensionar ou terminar de carregar) mede a
// página a partir do topo e dispara o onUpdate com rolagem 0: o menu perdia o fundo e ficava quase
// invisível sobre as seções claras. Depois do recálculo, o fundo volta a seguir a posição real.
ScrollTrigger.addEventListener('refresh', () => nav.classList.toggle('is-solid', window.scrollY > 40));

/* ---------- Atuações: acordeão + foto que segue o cursor ---------- */

const index = document.querySelector('[data-index]');
const rows = [...index.querySelectorAll('.index__row')];
// cada linha controla o seu texto; fechado, o texto sai da leitura e o link "Conhecer a área"
// sai da ordem do Tab (inert). Sem JS, tudo fica aberto.
const setAberto = (row, aberto) => {
  row.setAttribute('aria-expanded', String(aberto));
  row.nextElementSibling.inert = !aberto;
};
rows.forEach((row, i) => {
  const body = row.nextElementSibling;
  body.id = `atuacao-${i + 1}`;
  row.setAttribute('aria-controls', body.id);
  setAberto(row, row.getAttribute('aria-expanded') === 'true');
});
rows.forEach((row) => {
  row.addEventListener('click', () => {
    const open = row.getAttribute('aria-expanded') === 'true';
    rows.forEach((r) => setAberto(r, false));
    setAberto(row, !open);
    // o acordeão muda a altura da página: recalcula os gatilhos ao fim da transição
    setTimeout(() => ScrollTrigger.refresh(), 650);
  });
});

if (finePointer && !reduce) {
  const preview = document.querySelector('[data-preview]');
  const imgs = {};
  rows.forEach((row) => {
    const src = row.dataset.img;
    if (imgs[src]) return;
    const img = new Image();
    img.src = src; img.alt = ''; img.decoding = 'async';
    preview.appendChild(img);
    imgs[src] = img;
  });

  const xTo = gsap.quickTo(preview, 'x', { duration: 0.7, ease: 'power3' });
  const yTo = gsap.quickTo(preview, 'y', { duration: 0.7, ease: 'power3' });
  const rTo = gsap.quickTo(preview, 'rotation', { duration: 0.9, ease: 'power3' });
  let lastX = 0;
  gsap.set(preview, { xPercent: -50, yPercent: -50 });

  // A moldura só aparece com o cursor de fato sobre uma linha, e sempre com a foto dela.
  // Antes ela abria no pointerenter da lista: numa rolagem longa (ex.: Início → Sócios),
  // a lista passava sob o cursor parado, a moldura abria vazia e ficava presa na tela.
  let current = null;
  let visible = false;
  const show = (src) => {
    if (current === imgs[src]) return;
    current?.classList.remove('is-on');
    current = imgs[src];
    current.classList.add('is-on');
  };
  const open = (x, y) => {
    if (visible) return;
    visible = true;
    gsap.set(preview, { x, y });
    gsap.to(preview, { opacity: 1, scale: 1, duration: 0.5, ease: EASE, overwrite: 'auto' });
  };
  const close = () => {
    if (!visible) return;
    visible = false;
    rTo(0);
    gsap.to(preview, { opacity: 0, scale: 0.9, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
  };

  index.addEventListener('pointerleave', close);
  index.addEventListener('pointermove', (e) => {
    const row = e.target.closest('.index__row');
    if (!row) { close(); return; }
    show(row.dataset.img);
    open(e.clientX + 40, e.clientY);
    xTo(e.clientX + 40);
    yTo(e.clientY);
    rTo(gsap.utils.clamp(-7, 7, (e.clientX - lastX) * 0.35)); // inclina na direção do gesto
    lastX = e.clientX;
  });
  // rolar sem mexer o mouse também fecha (o navegador nem sempre avisa a saída do cursor)
  ScrollTrigger.create({ trigger: index, start: 'top bottom', end: 'bottom top', onLeave: close, onLeaveBack: close });
  window.addEventListener('wheel', close, { passive: true });
}

/* ---------- Presença nacional: mapa ---------- */
// Frentes por estado: distribuição PROVISÓRIA, a confirmar com o escritório (docs/PENDENCIAS.md)
const FRENTES = {
  CE: { nome: 'Ceará · Sede', areas: ['Todas as frentes do escritório'] },
  SP: { nome: 'São Paulo', areas: ['Direito Empresarial', 'Proteção de Dados', 'Assessoria Contínua'] },
  PE: { nome: 'Pernambuco', areas: ['Execução de Dívidas', 'Direito Imobiliário'] },
  ES: { nome: 'Espírito Santo', areas: ['Direito Cível', 'Execução de Dívidas'] },
  AM: { nome: 'Amazonas', areas: ['Direito Empresarial', 'Direito Cível'] },
  MA: { nome: 'Maranhão', areas: ['Família e Sucessões', 'Direito Imobiliário'] },
  GO: { nome: 'Goiás', areas: ['Direito Imobiliário', 'Execução de Dívidas'] },
  MG: { nome: 'Minas Gerais', areas: ['Direito Empresarial', 'Família e Sucessões', 'Proteção de Dados'] },
};
const mapa = document.querySelector('[data-mapa]');
if (mapa) {
  const fig = mapa.querySelector('[data-mapa-svg]');
  fig.innerHTML = mapaSvg;
  const nomeEl = mapa.querySelector('[data-mapa-nome]');
  const areasEl = mapa.querySelector('[data-mapa-areas]');
  const botoes = [...mapa.querySelectorAll('.uf')];
  let fixo = 'CE';   // estado escolhido (clique/teclado)
  let atual = null;  // estado em destaque agora (inclui o hover)

  const destacar = (uf) => {
    if (uf === atual) return;
    atual = uf;
    mapa.querySelectorAll('svg [data-uf]').forEach((el) => el.classList.toggle('is-on', el.dataset.uf === uf));
    botoes.forEach((b) => b.classList.toggle('is-on', b.dataset.uf === uf));
    const f = FRENTES[uf];
    nomeEl.textContent = f.nome;
    areasEl.innerHTML = f.areas.map((a) => `<li>${a}</li>`).join('');
    if (!reduce) gsap.fromTo(areasEl.children, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: EASE, overwrite: true });
  };
  const fixar = (uf) => {
    fixo = uf;
    botoes.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.uf === uf)));
    destacar(uf);
  };

  botoes.forEach((b) => {
    b.addEventListener('click', () => fixar(b.dataset.uf));
    b.addEventListener('pointerenter', () => destacar(b.dataset.uf));
    b.addEventListener('focus', () => destacar(b.dataset.uf));
    b.addEventListener('blur', () => destacar(fixo));
  });
  mapa.querySelector('.ufs').addEventListener('pointerleave', () => destacar(fixo));

  // no mapa: passar o mouse ou tocar num estado ativo
  const svg = fig.querySelector('svg');
  svg.addEventListener('pointerover', (e) => {
    const uf = e.target.closest('[data-uf]')?.dataset.uf;
    if (uf) destacar(uf);
  });
  svg.addEventListener('pointerleave', () => destacar(fixo));
  svg.addEventListener('click', (e) => {
    const uf = e.target.closest('[data-uf]')?.dataset.uf;
    if (uf) fixar(uf);
  });

  destacar('CE');
}

/* ---------- Botões magnéticos ---------- */

if (finePointer && !reduce) {
  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    const label = btn.querySelector('span');
    const bx = gsap.quickTo(btn, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    const by = gsap.quickTo(btn, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    const lx = gsap.quickTo(label, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    const ly = gsap.quickTo(label, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      bx(dx * 0.22); by(dy * 0.3); lx(dx * 0.1); ly(dy * 0.12);
    });
    btn.addEventListener('pointerleave', () => { bx(0); by(0); lx(0); ly(0); });
  });
}

/* ---------- Hero: vídeo de fundo ---------- */
// toca só com a hero visível; com movimento reduzido fica no quadro do poster
{
  const video = document.querySelector('[data-hero-video]');
  if (video) {
    if (reduce) {
      video.removeAttribute('autoplay');
      video.pause();
    } else {
      const play = () => video.play().catch(() => {});
      ScrollTrigger.create({
        trigger: '.hero', start: 'top bottom', end: 'bottom top',
        onToggle: (self) => (self.isActive ? play() : video.pause()),
      });
      // afasta devagar enquanto a página sobe: o fundo fica atrás do texto
      gsap.to('[data-hero-bg] .hero__video', {
        yPercent: 12, scale: 1.06, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });
    }
  }
}

/* ---------- Formulário de diagnóstico → WhatsApp ---------- */

const form = document.querySelector('[data-form]');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = form.nome;
  const tel = form.telefone;
  const checks = [
    [nome, nome.value.trim().length >= 2, 'e-nome'],
    [tel, tel.value.replace(/\D/g, '').length >= 10, 'e-tel'],
  ];
  let firstBad = null;
  checks.forEach(([input, ok, errId]) => {
    const err = document.getElementById(errId);
    err.hidden = ok;
    input.setAttribute('aria-invalid', String(!ok));
    if (ok) input.removeAttribute('aria-describedby');
    else { input.setAttribute('aria-describedby', errId); firstBad ??= input; }
  });
  if (firstBad) { firstBad.focus(); return; }

  const msg = [
    `Olá! Gostaria de agendar um diagnóstico.`,
    `Nome: ${nome.value.trim()}`,
    `Telefone: ${tel.value.trim()}`,
    `Assunto: ${form.area.value}`,
    form.mensagem.value.trim() && `Caso: ${form.mensagem.value.trim()}`,
  ].filter(Boolean).join('\n');
  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  // nova aba no computador; se o navegador bloquear (celular, Instagram, Safari), abre na mesma aba
  const aba = window.open(url, '_blank');
  if (aba) aba.opener = null;
  else window.location.href = url;
});

/* ---------- Animações ---------- */

if (reduce) {
  html.classList.remove('intro-on');
} else {
  document.fonts.ready.then(initMotion);
}

function initMotion() {
  // Títulos: linhas sobem por trás de uma máscara
  const lineSplits = new Map();
  let heroDone = false;
  document.querySelectorAll('[data-lines]').forEach((el) => {
    const inHero = !!el.closest('.hero');
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'line',
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: 'visible' });
        self.masks?.forEach((m) => m.classList.add('line-mask'));
        if (inHero && heroDone) return; // re-split por resize depois da entrada: fica parado
        const tween = gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.4,
          stagger: 0.09,
          ease: EASE,
          paused: inHero,
          scrollTrigger: inHero ? undefined : { trigger: el, start: 'top 85%', once: true },
        });
        lineSplits.set(el, tween);
        return tween;
      },
    });
  });

  // Manifesto: palavras acendem conforme a leitura
  const words = document.querySelector('[data-words]');
  if (words) {
    // leitor de tela: lê o texto inteiro numa cópia oculta; o texto animado fica fora da árvore
    // (aria-label não é permitido em <p>, e palavras soltas seriam lidas uma a uma)
    const leitura = document.createElement('p');
    leitura.className = 'sr-only';
    leitura.textContent = words.textContent.replace(/\s+/g, ' ').trim();
    words.before(leitura);
    const split = SplitText.create(words, { type: 'words', aria: 'hidden' });
    // parte de 0,6 (contraste 3,8:1, acima dos 3:1 de texto grande): o efeito continua, o texto já é legível
    gsap.fromTo(split.words, { opacity: 0.6 }, {
      opacity: 1,
      ease: 'none',
      stagger: 0.1,
      scrollTrigger: { trigger: words, start: 'top 78%', end: 'bottom 48%', scrub: true },
    });
  }

  // Blocos de texto: sobem e aparecem em lote
  const fades = [...document.querySelectorAll('[data-fade]')].filter((el) => !el.closest('.hero'));
  ScrollTrigger.batch(fades, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1.2, stagger: 0.08, ease: EASE, overwrite: true }),
  });

  // Imagens: cortina em três tiras (as barras da marca) que sobem em sequência
  document.querySelectorAll('[data-reveal-media]').forEach((fig) => {
    const cover = document.createElement('div');
    cover.className = 'reveal-cover';
    cover.innerHTML = '<i></i><i></i><i></i>';
    fig.appendChild(cover);
    if (fig.closest('.hero')) return; // a do hero entra na timeline de abertura
    gsap.to(cover.children, {
      scaleY: 0,
      duration: 1.2,
      stagger: 0.12,
      ease: 'expo.inOut',
      scrollTrigger: { trigger: fig, start: 'top 85%', once: true },
      onComplete: () => cover.remove(),
    });
  });

  // Revelação: a foto entra no duotom da marca e ganha cor enquanto o olhar chega nela
  document.querySelectorAll('[data-develop]').forEach((m) => {
    if (m.dataset.develop === 'intro' || m.closest('[data-process]')) return; // hero e processo têm gatilho próprio
    gsap.to(m.querySelector('.media__cor'), {
      opacity: 1,
      ease: 'none',
      scrollTrigger: { trigger: m, start: 'top 78%', end: 'center 45%', scrub: true },
    });
  });

  // Setores: a faixa corre sozinha e acelera com a rolagem, no sentido da rolagem
  const marquee = document.querySelector('[data-marquee]');
  if (marquee) {
    marquee.classList.add('is-driven');
    const loop = gsap.to(marquee.querySelector('.marquee__track'), { xPercent: -50, duration: 48, ease: 'none', repeat: -1 });
    let dir = 1;
    ScrollTrigger.create({
      trigger: marquee,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => (self.isActive ? loop.resume() : loop.pause()),
      onUpdate(self) {
        dir = self.direction;
        const boost = gsap.utils.clamp(1, 7, 1 + Math.abs(self.getVelocity()) / 260);
        gsap.to(loop, { timeScale: boost * dir, duration: 0.25, overwrite: true })
          .then(() => gsap.to(loop, { timeScale: dir, duration: 1.4, ease: 'power2.out', overwrite: true }));
      },
    });
    if (finePointer) {
      marquee.addEventListener('pointerenter', () => gsap.to(loop, { timeScale: 0.15 * dir, duration: 0.6, overwrite: true }));
      marquee.addEventListener('pointerleave', () => gsap.to(loop, { timeScale: dir, duration: 0.8, overwrite: true }));
    }
  }

  // Mapa: os estados acendem em sequência, as rotas saem de Fortaleza e os números pousam
  const mapaSvgEl = document.querySelector('[data-mapa] svg');
  if (mapaSvgEl) {
    const ordem = ['CE', 'SP', 'PE', 'ES', 'AM', 'MA', 'GO', 'MG'];
    const sel = (grupo) => ordem.map((uf) => mapaSvgEl.querySelector(`${grupo} [data-uf="${uf}"]`)).filter(Boolean);
    gsap.timeline({ scrollTrigger: { trigger: mapaSvgEl, start: 'top 75%', once: true }, defaults: { ease: EASE } })
      .from(mapaSvgEl.querySelector('.mapa__ufs'), { opacity: 0, scale: 0.96, transformOrigin: '50% 50%', duration: 1.4 })
      .from(mapaSvgEl.querySelector('.mapa__sede'), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.8 }, '<0.3')
      .from(sel('.mapa__ativos'), { opacity: 0, duration: 0.9, stagger: 0.09 }, '<0.1')
      .from(sel('.mapa__rotas'), { opacity: 0, duration: 0.9, stagger: 0.09 }, '<0.15')
      .from(sel('.mapa__pins').map((p) => p.firstElementChild), { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.8, stagger: 0.09, ease: 'back.out(2)' }, '<0.1');
  }

  // Encerramento: a paisagem se abre como uma janela ao chegar
  const closingBg = document.querySelector('[data-closing-bg]');
  if (closingBg) {
    gsap.fromTo(closingBg, { scale: 0.84 }, {
      scale: 1,
      ease: 'none',
      scrollTrigger: { trigger: closingBg.parentElement, start: 'top bottom', end: 'top top', scrub: true },
    });
  }

  // Parallax leve
  document.querySelectorAll('[data-parallax]').forEach((img) => {
    const v = parseFloat(img.dataset.parallax);
    gsap.fromTo(img, { yPercent: -v }, {
      yPercent: v,
      ease: 'none',
      scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  // Processo: rolagem horizontal fixada só no desktop; barras crescem ao entrar
  const stepBars = [...document.querySelectorAll('.step__bars')];
  const stepPhotos = [...document.querySelectorAll('[data-process] [data-develop]')];
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    const section = document.querySelector('[data-process]');
    gsap.set(section, { minHeight: '100svh', display: 'flex', flexDirection: 'column', justifyContent: 'center' });
    const track = document.querySelector('[data-process-track]');
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const setProgress = gsap.quickSetter('[data-process-progress]', 'scaleX');
    const pan = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        // Mantém a seção fixa enquanto as etapas passam com mais tempo de leitura.
        end: () => `+=${Math.max(distance() * 2, window.innerHeight * 3)}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => setProgress(self.progress),
      },
    });
    stepBars.forEach((bars) => gsap.from(bars.children, {
      scaleY: 0, duration: 1, stagger: 0.1, ease: EASE,
      scrollTrigger: { trigger: bars, containerAnimation: pan, start: 'left 90%', once: true },
    }));
    stepPhotos.forEach((m) => gsap.to(m.querySelector('.media__cor'), {
      opacity: 1, ease: 'none',
      scrollTrigger: { trigger: m, containerAnimation: pan, start: 'left 85%', end: 'center 50%', scrub: true },
    }));
  });
  mm.add('(max-width: 1023px)', () => {
    stepBars.forEach((bars) => gsap.from(bars.children, {
      scaleY: 0, duration: 1, stagger: 0.1, ease: EASE,
      scrollTrigger: { trigger: bars, start: 'top 90%', once: true },
    }));
    stepPhotos.forEach((m) => gsap.to(m.querySelector('.media__cor'), {
      opacity: 1, ease: 'none',
      scrollTrigger: { trigger: m, start: 'top 78%', end: 'center 45%', scrub: true },
    }));
  });

  // recalcula as posições quando tudo terminar de carregar (imagens, vídeo):
  // se algo acima do processo mudar de altura, o trecho fixo continua começando no lugar certo
  if (document.readyState === 'complete') ScrollTrigger.refresh();
  else window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  ScrollTrigger.sort();

  window.__fmHeroDone = () => { heroDone = true; };
  intro(lineSplits);
}

/* ---------- Abertura + entrada do hero ---------- */

function intro(lineSplits) {
  const hero = document.querySelector('.hero');
  const heroTitle = hero.querySelector('[data-lines]');
  const heroBg = hero.querySelector('[data-hero-bg]');
  const heroFades = hero.querySelectorAll('[data-fade]');

  const tl = gsap.timeline({ defaults: { ease: EASE } });

  if (html.classList.contains('intro-on')) {
    const introEl = document.querySelector('.intro');
    lenis?.stop();
    window.scrollTo(0, 0);
    tl.to(introEl.querySelectorAll('i'), { scaleY: 1, duration: 0.9, stagger: 0.12, ease: 'expo.inOut' })
      .to(introEl, { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '+=0.15')
      .add(() => {
        html.classList.remove('intro-on');
        gsap.set(introEl, { clearProps: 'transform' });
        lenis?.start();
        try { sessionStorage.setItem('fm-intro', '1'); } catch (e) { /* modo privado */ }
      });
  }

  tl.add(() => { lineSplits.get(heroTitle)?.play(); window.__fmHeroDone?.(); }, html.classList.contains('intro-on') ? '-=0.55' : 0.1)
    .from(heroBg, { opacity: 0, scale: 1.08, duration: 2.4, ease: 'power2.out' }, '<')
    .to(heroFades, { opacity: 1, y: 0, duration: 1.2, stagger: 0.1 }, '<0.2');
}
