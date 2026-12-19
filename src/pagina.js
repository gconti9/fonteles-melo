// Páginas internas (ex.: política de privacidade): só o essencial da home.
// Sem rolagem suave e sem animações de entrada: são páginas de leitura.

import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource-variable/montserrat/index.css';
import './style.css';

import logoHorizontal from './assets/logo-horizontal.svg?raw';
import logoMonograma from './assets/logo-monograma.svg?raw';
import iArrow from '@phosphor-icons/core/assets/light/arrow-up-right-light.svg?raw';
import iArrowLeft from '@phosphor-icons/core/assets/light/arrow-left-light.svg?raw';
import iPin from '@phosphor-icons/core/assets/light/map-pin-light.svg?raw';
import iInsta from '@phosphor-icons/core/assets/light/instagram-logo-light.svg?raw';
import iLinkedin from '@phosphor-icons/core/assets/light/linkedin-logo-light.svg?raw';

window.__fm = true;
document.documentElement.classList.remove('intro-on');

const icons = {
  'arrow-up-right': iArrow, 'arrow-left': iArrowLeft, 'map-pin': iPin,
  'instagram-logo': iInsta, 'linkedin-logo': iLinkedin,
};
document.querySelectorAll('[data-icon]').forEach((el) => {
  el.insertAdjacentHTML('beforeend', icons[el.dataset.icon] || '');
  el.querySelector('svg')?.setAttribute('aria-hidden', 'true');
});

const logos = { horizontal: logoHorizontal, monograma: logoMonograma };
document.querySelectorAll('[data-logo]').forEach((el, i) => {
  // os SVGs repetem ids (clip_1...): prefixa por instância, como na home
  el.innerHTML = logos[el.dataset.logo]
    .replace(/id="([^"]+)"/g, `id="l${i}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#l${i}-$1)`);
  const svg = el.querySelector('svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
});
document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

/* Menu mobile */
const nav = document.querySelector('[data-nav]');
const menu = document.querySelector('[data-menu]');
const toggle = document.querySelector('[data-menu-toggle]');
const setMenu = (open) => {
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('.sr-only').textContent = open ? 'Fechar menu' : 'Abrir menu';
  nav.classList.toggle('menu-open', open);
  // com o menu aberto, o teclado e o leitor de tela não alcançam a página por trás
  document.querySelectorAll('.skip, main, footer').forEach((el) => (el.inert = open));
};
toggle.addEventListener('click', () => setMenu(menu.hidden));
document.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));
