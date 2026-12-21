import { CONFIG } from './config.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  createIcons, Droplets, Gem, ShieldCheck, Sun, Armchair, MessageCircle, MoveHorizontal,
  ScanSearch, ClipboardCheck, CalendarCheck, KeyRound, Plus, MapPin, Clock, Navigation,
} from 'lucide';

gsap.registerPlugin(ScrollTrigger);

/* ---------------------------------------------------------
   0. ¿Qué nivel de animación usamos?
   --------------------------------------------------------- */
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = window.matchMedia('(max-width: 767px)').matches;
const conn = navigator.connection || {};
const slowDevice =
  (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
  (navigator.deviceMemory && navigator.deviceMemory <= 3) ||
  conn.saveData || /(^|-)2g|3g/.test(conn.effectiveType || '');
const lite = isMobile && slowDevice; // celular lento: solo animaciones ligeras
const anim = !reduced;

/* ---------------------------------------------------------
   1. Íconos
   --------------------------------------------------------- */
createIcons({
  icons: {
    Droplets, Gem, ShieldCheck, Sun, Armchair, MessageCircle, MoveHorizontal,
    ScanSearch, ClipboardCheck, CalendarCheck, KeyRound, Plus, MapPin, Clock, Navigation,
  },
});

/* ---------------------------------------------------------
   2. WhatsApp: enlaces con mensaje + medición de clics
   --------------------------------------------------------- */
const waUrl = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

function trackWhatsApp(source) {
  // Meta Pixel → evento "Contact"
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Contact', { content_name: source, content_category: 'whatsapp' });
  }
  // Google Analytics 4 → evento "whatsapp_click"
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'whatsapp_click', { button_location: source });
  }
  // Por si después usan Google Tag Manager
  (window.dataLayer = window.dataLayer || []).push({ event: 'whatsapp_click', button_location: source });
}

document.querySelectorAll('[data-wa]').forEach((el) => {
  const key = el.dataset.wa;
  el.href = waUrl(CONFIG.messages[key] || CONFIG.messages.hero);
  el.target = '_blank';
  el.rel = 'noopener';
  el.addEventListener('click', () => trackWhatsApp(key));
});

// Mini formulario: arma el mensaje y abre WhatsApp (no guarda datos)
const form = document.getElementById('quickForm');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const d = new FormData(form);
  const msg = `Hola, soy ${d.get('nombre').trim()}. Tengo un ${d.get('auto').trim()} y me interesa: ${d.get('servicio')}. ¿Me pueden cotizar?`;
  trackWhatsApp(`formulario: ${d.get('servicio')}`);
  window.open(waUrl(msg), '_blank', 'noopener');
});

/* ---------------------------------------------------------
   3. Menú: fondo al hacer scroll + hamburguesa
   --------------------------------------------------------- */
const nav = document.getElementById('nav');
const toggle = document.getElementById('menuToggle');
let lenis = null;

const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  document.body.style.overflow = open ? 'hidden' : '';
  open ? lenis?.stop() : lenis?.start();
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
document.querySelectorAll('#menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
window.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

/* ---------------------------------------------------------
   4. Antes / después arrastrable
   --------------------------------------------------------- */
const compare = document.getElementById('compare');
const range = compare?.querySelector('.compare__range');
const setPos = (v) => {
  compare.style.setProperty('--pos', `${v}%`);
  range.value = v;
};
range?.addEventListener('input', () => setPos(range.value));

/* ---------------------------------------------------------
   5. Año del footer
   --------------------------------------------------------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------------------------------------------------------
   6. Video del hero: no lo cargamos si la persona ahorra datos
   --------------------------------------------------------- */
const video = document.querySelector('.hero__video');
if (video && (reduced || conn.saveData)) {
  video.removeAttribute('autoplay');
  video.pause();
  video.querySelector('source')?.remove();
  video.load(); // se queda la imagen poster
}

/* ---------------------------------------------------------
   7. Animaciones
   --------------------------------------------------------- */
window.__animReady = true;

if (!anim) {
  document.documentElement.classList.remove('js-anim');
} else {
  // Scroll suave (solo si el equipo aguanta)
  if (!lite) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Enlaces internos (#seccion) con scroll suave y compensando el menú
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2 || a.dataset.wa) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: id === '#top' ? 0 : -70 });
      else target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Separa títulos en palabras para animarlas
  const splitWords = (el) => {
    const wrap = (node) => {
      const w = document.createElement('span');
      w.className = 'w';
      const i = document.createElement('span');
      i.className = 'wi';
      w.appendChild(i);
      i.appendChild(node);
      return w;
    };
    [...el.childNodes].forEach((node) => {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(' '));
          else frag.appendChild(wrap(document.createTextNode(part)));
        });
        el.replaceChild(frag, node);
      } else if (node.nodeType === 1 && node.tagName !== 'BR') {
        el.replaceChild(wrap(node.cloneNode(true)), node);
      }
    });
    return el.querySelectorAll('.wi');
  };

  // HERO: entrada al cargar
  const heroTitle = document.querySelector('.hero [data-split]');
  const heroWords = splitWords(heroTitle);
  const heroReveal = document.querySelectorAll('.hero [data-reveal]');
  gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 })
    .fromTo('.hero__media', { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'power2.out' }, 0)
    .fromTo(heroReveal[0], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 }, 0.2)
    .from(heroWords, { yPercent: 115, duration: 1.3, stagger: 0.09 }, 0.3)
    .fromTo([...heroReveal].slice(1), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.12 }, 0.85)
    .from('.nav__inner', { opacity: 0, y: -20, duration: 1 }, 0.4);

  // Títulos de sección: palabras que suben al aparecer
  document.querySelectorAll('[data-split]').forEach((el) => {
    if (el === heroTitle) return;
    const words = splitWords(el);
    gsap.from(words, {
      yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.07,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // Secciones y tarjetas: fade + subir
  ScrollTrigger.batch('[data-reveal]:not(.hero [data-reveal])', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1, overwrite: true }),
  });

  // Contadores
  document.querySelectorAll('[data-count]').forEach((el) => {
    const to = parseFloat(el.dataset.count);
    const from = parseFloat(el.dataset.from || 0);
    const decimals = (el.dataset.count.split('.')[1] || '').length;
    const obj = { v: from };
    el.textContent = from.toFixed(decimals);
    gsap.to(obj, {
      v: to, duration: 2, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => { el.textContent = obj.v.toFixed(decimals); },
    });
  });

  const mm = gsap.matchMedia();

  // EFECTO WOW (escritorio): la sección se queda fija y el scroll revela el "después"
  if (!lite) {
    mm.add('(min-width: 1024px)', () => {
      const state = { p: 88 };
      setPos(state.p);
      gsap.to(state, {
        p: 8, ease: 'none',
        onUpdate: () => setPos(state.p.toFixed(1)),
        scrollTrigger: { trigger: '.ba', start: 'top top', end: '+=130%', pin: '.ba__pin', scrub: 0.6, anticipatePin: 1 },
      });

      // Parallax del hero y del cierre
      gsap.to('.hero__media', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.fromTo('.closing__bg', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.closing', start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }

  // Celular / tablet: pista de que el slider se arrastra
  mm.add('(max-width: 1023px)', () => {
    const s = { p: 50 };
    gsap.timeline({ scrollTrigger: { trigger: compare, start: 'top 70%', once: true } })
      .to(s, { p: 78, duration: 0.8, ease: 'power2.inOut', onUpdate: () => setPos(s.p) })
      .to(s, { p: 22, duration: 1.1, ease: 'power2.inOut', onUpdate: () => setPos(s.p) })
      .to(s, { p: 50, duration: 0.8, ease: 'power2.inOut', onUpdate: () => setPos(s.p) });
  });

  // Recalcula posiciones cuando cargan fuentes e imágenes
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
