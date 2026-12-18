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
import iPlus from '@phosphor-icons/core/assets/light/plus-light.svg?raw';
import iArrow from '@phosphor-icons/core/assets/light/arrow-up-right-light.svg?raw';
import iPhone from '@phosphor-icons/core/assets/light/phone-light.svg?raw';
import iMail from '@phosphor-icons/core/assets/light/envelope-simple-light.svg?raw';
import iPin from '@phosphor-icons/core/assets/light/map-pin-light.svg?raw';
import iInsta from '@phosphor-icons/core/assets/light/instagram-logo-light.svg?raw';
import iLinkedin from '@phosphor-icons/core/assets/light/linkedin-logo-light.svg?raw';

window.__fm = true;
gsap.registerPlugin(ScrollTrigger, SplitText);

const WHATSAPP = '5585989261545'; // a confirmar (ver docs/PENDENCIAS.md)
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
  lenis?.stop();
  if (!reduce) gsap.fromTo(menu.querySelectorAll('a'), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.05, ease: EASE });
}
function closeMenu() {
  if (menu.hidden) return;
  withTransition(() => { menu.hidden = true; });
  toggle.setAttribute('aria-expanded', 'false');
  toggle.querySelector('.sr-only').textContent = 'Abrir menu';
  nav.classList.remove('menu-open');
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

/* ---------- Atuações: acordeão + foto que segue o cursor ---------- */

const index = document.querySelector('[data-index]');
const rows = [...index.querySelectorAll('.index__row')];
rows.forEach((row) => {
  row.addEventListener('click', () => {
    const open = row.getAttribute('aria-expanded') === 'true';
    rows.forEach((r) => r.setAttribute('aria-expanded', 'false'));
    row.setAttribute('aria-expanded', String(!open));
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

  let current = null;
  const show = (src) => {
    if (current === imgs[src]) return;
    current?.classList.remove('is-on');
    current = imgs[src];
    current.classList.add('is-on');
  };

  index.addEventListener('pointerenter', (e) => {
    gsap.set(preview, { x: e.clientX + 40, y: e.clientY });
    gsap.to(preview, { opacity: 1, scale: 1, duration: 0.5, ease: EASE });
  });
  index.addEventListener('pointerleave', () => { rTo(0); gsap.to(preview, { opacity: 0, scale: 0.9, duration: 0.4, ease: 'power2.out' }); });
  index.addEventListener('pointermove', (e) => {
    xTo(e.clientX + 40);
    yTo(e.clientY);
    rTo(gsap.utils.clamp(-7, 7, (e.clientX - lastX) * 0.35)); // inclina na direção do gesto
    lastX = e.clientX;
    const row = e.target.closest('.index__row');
    if (row) show(row.dataset.img);
  });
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

/* ---------- Hero: foto e moldura em planos diferentes ---------- */

if (finePointer && !reduce) {
  const hero = document.querySelector('.hero');
  const layers = [
    [document.querySelector('[data-hero-media]'), 14],
    [document.querySelector('[data-hero-frame]'), -22],
    [document.querySelector('.hero__bars'), -30],
  ].map(([el, depth]) => ({
    x: gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3' }),
    y: gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power3' }),
    depth,
  }));
  hero.addEventListener('pointermove', (e) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    layers.forEach((l) => { l.x(nx * l.depth); l.y(ny * l.depth); });
  });
  hero.addEventListener('pointerleave', () => layers.forEach((l) => { l.x(0); l.y(0); }));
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
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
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
    const split = SplitText.create(words, { type: 'words' });
    gsap.fromTo(split.words, { opacity: 0.14 }, {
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
    const track = document.querySelector('[data-process-track]');
    const distance = () => track.scrollWidth - window.innerWidth;
    const setProgress = gsap.quickSetter('[data-process-progress]', 'scaleX');
    const pan = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${distance()}`,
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

  window.__fmHeroDone = () => { heroDone = true; };
  intro(lineSplits);
}

/* ---------- Abertura + entrada do hero ---------- */

function intro(lineSplits) {
  const hero = document.querySelector('.hero');
  const heroTitle = hero.querySelector('[data-lines]');
  const heroCover = hero.querySelectorAll('.reveal-cover i');
  const heroImg = hero.querySelector('.hero__media .media__inner');
  const heroCor = hero.querySelector('.media__cor');
  const heroFrame = hero.querySelector('[data-hero-frame]');
  const heroFades = hero.querySelectorAll('[data-fade]');
  const heroBars = hero.querySelectorAll('.hero__bars i');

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
    .to(heroCover, { scaleY: 0, duration: 1.3, stagger: 0.14, ease: 'expo.inOut' }, '<')
    .from(heroImg, { scale: 1.25, duration: 2.2, ease: EASE }, '<')
    .from(heroFrame, { opacity: 0, x: -24, y: -24, duration: 1.6 }, '<0.5')
    .to(heroCor, { opacity: 1, duration: 2.4, ease: 'power2.inOut' }, '<0.4')
    .from(heroBars, { scaleY: 0, duration: 1.2, stagger: 0.1 }, '<0.3')
    .to(heroFades, { opacity: 1, y: 0, duration: 1.2, stagger: 0.1 }, '<0.2');
}
