/**
 * BGTI KRONIC 2K27 — Interactive Frontend Layer
 *
 * Libraries (installed locally in /vendor so both Express and Vercel serve them):
 *  - GSAP 3.12.5 + ScrollTrigger 3.12.5 (timelines, pinned horizontal gallery, scrub & snap)
 *  - Lenis 1.1.13 (smooth scrolling synced to the GSAP ticker)
 *  - Three.js 0.160.0 + GLTFLoader + RoomEnvironment (WebGL "Kronos Core" hero centerpiece)
 *  - anime.js 4.2.0 splitText (word/character reveal on section headings)
 *
 * Progressive enhancement: every subsystem is wrapped so a failure or
 * prefers-reduced-motion never affects registration, payments or API features.
 */

'use strict';

import { animate, splitText, stagger } from 'animejs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function boot() {
  if (gsap && ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    initSmoothScroll();
    initHeroTimeline();
    initInteractiveHeroTitle();
    initInteractiveBrand();
    initPinnedThemesGallery();
    initScheduleScrub();
    initCardReveals();
    initCardTilt();
  }
  initAnimeSplitText();
  // 3D hero model intentionally disabled; Three.js/GLTFLoader/RoomEnvironment
  // remain bundled in /vendor for future optional .glb use.
  if (ScrollTrigger) ScrollTrigger.refresh();
}

// ---------- LENIS + GSAP TICKER ----------
function initSmoothScroll() {
  if (reducedMotion || typeof window.Lenis !== 'function') return;
  try {
    const lenis = new window.Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    window.__k27ScrollTo = (target) => lenis.scrollTo(target, { offset: -76, duration: 1.05 });
  } catch (err) {
    console.warn('[immersive] Lenis smooth scroll skipped:', err);
  }
}

// ---------- HERO ENTRANCE TIMELINE ----------
function initHeroTimeline() {
  if (reducedMotion) return;
  try {
    gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.12 })
      .from('#home .inline-flex', { y: -18, opacity: 0, duration: 0.6 })
      .from('#home h1', { y: 28, opacity: 0, duration: 0.85 }, '-=0.35')
      .from('#home > div > div > p', { y: 18, opacity: 0, duration: 0.7 }, '-=0.5')
      .from('#home .grid > div', { y: 22, opacity: 0, duration: 0.55, stagger: 0.08 }, '-=0.45')
      .from('#countdown-timer', { y: 24, opacity: 0, duration: 0.65 }, '-=0.35')
      .from('#hero-cta', { y: 16, opacity: 0, duration: 0.55 }, '-=0.35');
  } catch (err) {
    console.warn('[immersive] Hero timeline skipped:', err);
  }
}

// ---------- INTERACTIVE CURSIVE HERO TITLE ----------
function initInteractiveHeroTitle() {
  if (reducedMotion) return;
  const title = document.getElementById('hero-title');
  if (!title || title.dataset.k27Interactive) return;
  title.dataset.k27Interactive = '1';

  const gradientSpan = title.querySelector('.k27-gradient-text');
  const plainText = title.firstChild && title.firstChild.nodeType === Node.TEXT_NODE
    ? title.firstChild.textContent
    : 'BGTI ';

  title.textContent = '';
  const plainSpan = document.createElement('span');
  plainSpan.textContent = plainText;
  title.appendChild(plainSpan);
  if (gradientSpan) title.appendChild(gradientSpan);

  const wrapChars = (node, gradient) => {
    const text = node.textContent;
    const frag = document.createDocumentFragment();
    for (const ch of text) {
      const span = document.createElement('span');
      span.className = 'k27-char' + (gradient ? ' k27-gradient-char' : '');
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      frag.appendChild(span);
    }
    node.textContent = '';
    node.appendChild(frag);
  };
  wrapChars(plainSpan, false);
  if (gradientSpan) wrapChars(gradientSpan, true);

  const chars = Array.from(title.querySelectorAll('.k27-char'));
  title.addEventListener('pointerenter', () => {
    gsap.fromTo(chars, { y: 0, scale: 1, rotateZ: 0 }, {
      y: -12,
      scale: 1.06,
      rotateZ: (i) => (i % 2 ? 3 : -3),
      duration: 0.42,
      stagger: { each: 0.025, from: 'start' },
      ease: 'power2.out',
      yoyo: true,
      repeat: 1,
      overwrite: true
    });
  });
}

// ---------- INTERACTIVE HEADER BRAND ----------
function initInteractiveBrand() {
  if (reducedMotion) return;
  const brand = document.getElementById('brand-lockup');
  if (!brand || brand.dataset.k27Interactive) return;
  brand.dataset.k27Interactive = '1';
  const chars = Array.from(brand.querySelectorAll('.k27-brand-char'));
  if (!chars.length) return;
  brand.addEventListener('pointerenter', () => {
    gsap.fromTo(chars, { y: 0, scale: 1 }, {
      y: -3,
      scale: 1.04,
      duration: 0.28,
      stagger: 0.06,
      ease: 'power2.out',
      yoyo: true,
      repeat: 1,
      overwrite: true
    });
  });
}

// ---------- PINNED HORIZONTAL THEMES GALLERY (scrub + snap, desktop) ----------
function initPinnedThemesGallery() {
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    const section = document.getElementById('themes');
    const track = document.getElementById('themes-grid');
    if (!section || !track || track.children.length < 2) return undefined;

    const cards = Array.from(track.children);
    const cardWidth = 340;
    gsap.set(track, { display: 'flex', gap: '1.25rem', width: 'max-content', willChange: 'transform' });
    gsap.set(cards, { flex: `0 0 ${cardWidth}px` });

    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);
    if (distance() < 40) {
      gsap.set(track, { clearProps: 'display,gap,width,willChange' });
      gsap.set(cards, { clearProps: 'flex' });
      return undefined;
    }

    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top+=88',
        end: () => `+=${distance() + 260}`,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        snap: {
          snapTo: 1 / (cards.length - 1),
          duration: { min: 0.15, max: 0.45 },
          delay: 0.05
        }
      }
    });

    return () => {
      if (tween.scrollTrigger) tween.scrollTrigger.kill();
      tween.kill();
      gsap.set(track, { clearProps: 'display,gap,width,transform,willChange' });
      gsap.set(cards, { clearProps: 'flex' });
    };
  });
}

// ---------- SCHEDULE TIMELINE (scrub + snap) ----------
function initScheduleScrub() {
  const mm = gsap.matchMedia();
  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
    const items = gsap.utils.toArray('#schedule-timeline > div');
    if (items.length < 2) return undefined;
    gsap.set(items, { opacity: 0.35, y: 28 });
    const tween = gsap.to(items, {
      opacity: 1,
      y: 0,
      stagger: 0.2,
      ease: 'none',
      scrollTrigger: {
        trigger: '#schedule',
        start: 'top 72%',
        end: 'bottom 50%',
        scrub: 0.8,
        snap: {
          snapTo: 1 / (items.length - 1),
          duration: { min: 0.15, max: 0.4 },
          delay: 0.05
        }
      }
    });
    return () => {
      if (tween.scrollTrigger) tween.scrollTrigger.kill();
      tween.kill();
      gsap.set(items, { clearProps: 'opacity,transform' });
    };
  });
}

// ---------- SCROLL REVEALS ----------
function initCardReveals() {
  if (reducedMotion) return;
  try {
    ScrollTrigger.batch(
      '#problems-grid > article, #prizes .glass-card, #faq-accordion > div, #leaderboard-list > article',
      {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => gsap.from(batch, {
          y: 26,
          opacity: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: 'power2.out',
          overwrite: true
        })
      }
    );
  } catch (err) {
    console.warn('[immersive] Scroll reveals skipped:', err);
  }
}

// ---------- SUBTLE PRIZE CARD TILT ----------
function initCardTilt() {
  if (reducedMotion) return;
  document.querySelectorAll('#prizes .glass-card').forEach((card) => {
    card.classList.add('k27-tilt');
    card.addEventListener('pointermove', (ev) => {
      const rect = card.getBoundingClientRect();
      const x = (ev.clientX - rect.left) / rect.width - 0.5;
      const y = (ev.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, { rotateY: x * 7, rotateX: -y * 7, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
    });
    card.addEventListener('pointerleave', () => {
      gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.5, ease: 'power2.out', overwrite: 'auto' });
    });
  });
}

// ---------- ANIME.JS v4 splitText WORD / CHARACTER REVEAL ----------
function initAnimeSplitText() {
  if (reducedMotion || typeof splitText !== 'function') return;
  ['#themes h2', '#projects h2', '#leaderboard h2'].forEach((selector) => {
    const heading = document.querySelector(selector);
    if (!heading || heading.dataset.k27SplitDone) return;
    heading.dataset.k27SplitDone = '1';
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        try {
          const { chars } = splitText(heading, { chars: true, words: true, accessible: true });
          if (chars && chars.length) {
            animate(chars, {
              opacity: [0, 1],
              translateY: [18, 0],
              duration: 620,
              delay: stagger(16)
            });
          }
        } catch (err) {
          console.warn('[immersive] anime.js splitText skipped for', selector, err);
        }
      });
    }, { threshold: 0.45 });
    observer.observe(heading);
  });
}

// ---------- THREE.JS 0.160 WEBGL KRONOS CORE ----------
function initThreeHero() {
  const canvas = document.getElementById('hero-3d-canvas');
  if (!canvas || !canvas.clientWidth) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    canvas.style.display = 'none';
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.set(0, 0, 5.6);

  // Studio environment lighting via RoomEnvironment addon
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new RoomEnvironment();
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;
    envScene.dispose();
    pmrem.dispose();
  } catch (err) {
    console.warn('[immersive] RoomEnvironment skipped:', err);
  }
  scene.add(new THREE.AmbientLight(0x1e3a8a, 0.9));
  const blueLight = new THREE.DirectionalLight(0x60a5fa, 2.6);
  blueLight.position.set(3, 4, 5);
  scene.add(blueLight);
  const redLight = new THREE.PointLight(0xef4444, 36, 14);
  redLight.position.set(-3.2, -2.2, 3.4);
  scene.add(redLight);

  const core = new THREE.Group();
  scene.add(core);

  // Procedural BGTI "Kronos Core" (used unless /models/kronic.glb is provided)
  const crystal = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.25, 0),
    new THREE.MeshStandardMaterial({
      color: 0x0a2e73,
      metalness: 0.78,
      roughness: 0.22,
      flatShading: true,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.2
    })
  );
  const wire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.36, 0),
    new THREE.MeshBasicMaterial({ color: 0x60a5fa, wireframe: true, transparent: true, opacity: 0.32 })
  );
  const ringA = new THREE.Mesh(
    new THREE.TorusGeometry(1.85, 0.018, 12, 96),
    new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.7 })
  );
  ringA.rotation.x = 1.15;
  const ringB = new THREE.Mesh(
    new THREE.TorusGeometry(2.05, 0.014, 12, 96),
    new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.55 })
  );
  ringB.rotation.y = 0.85;
  ringB.rotation.x = 0.45;

  const defaultCore = new THREE.Group();
  defaultCore.add(crystal, wire);
  core.add(defaultCore, ringA, ringB);

  // Optional custom .glb model via manifest (avoids 404 console noise when absent)
  fetch('/models/manifest.json', { cache: 'no-store' })
    .then((res) => (res.ok ? res.json() : null))
    .then((manifest) => {
      const modelUrl = manifest && manifest.model;
      if (typeof modelUrl !== 'string' || !/^\/models\/[A-Za-z0-9._-]+\.glb$/i.test(modelUrl)) return;
      new GLTFLoader().load(modelUrl, (gltf) => {
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        model.scale.setScalar(2.5 / maxDim);
        box.setFromObject(model);
        model.position.sub(box.getCenter(new THREE.Vector3()));
        core.remove(defaultCore);
        core.add(model);
      }, undefined, () => { /* keep procedural core */ });
    })
    .catch(() => { /* optional asset absent */ });

  // Resize handling
  const resize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  if (typeof ResizeObserver === 'function') new ResizeObserver(resize).observe(canvas);
  window.addEventListener('resize', resize);

  // Pointer parallax + viewport visibility pause
  const pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };
  const hero = document.getElementById('home');
  if (hero) {
    hero.addEventListener('pointermove', (ev) => {
      const rect = hero.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((ev.clientY - rect.top) / rect.height - 0.5) * 2;
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { pointer.x = 0; pointer.y = 0; });
  }
  let visible = true;
  if (typeof IntersectionObserver === 'function') {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(canvas);
  }
  if (gsap && ScrollTrigger && !reducedMotion) {
    gsap.to(core.rotation, {
      z: Math.PI * 0.65,
      ease: 'none',
      scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 1 }
    });
  }

  const renderFrame = (time) => {
    if (!visible || document.hidden) return;
    const t = Number(time) * 0.001;
    eased.x += (pointer.x - eased.x) * 0.05;
    eased.y += (pointer.y - eased.y) * 0.05;
    if (!reducedMotion) {
      core.rotation.y = t * 0.26 + eased.x * 0.4;
      core.rotation.x = 0.16 + eased.y * 0.28 + Math.sin(t * 0.55) * 0.07;
      ringA.rotation.z = t * 0.32;
      ringB.rotation.z = -t * 0.22;
    } else {
      core.rotation.set(0.18, 0.35, 0);
    }
    renderer.render(scene, camera);
  };

  if (gsap && gsap.ticker) {
    gsap.ticker.add(renderFrame);
  } else {
    const loop = (t) => { renderFrame(t); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
}

// ---------- BOOT AFTER PORTAL DATA IS RENDERED ----------
let started = false;
function start() {
  if (started) return;
  started = true;
  requestAnimationFrame(() => {
    try { boot(); } catch (err) { console.warn('[immersive] init failed:', err); }
  });
}

window.addEventListener('k27:portal-ready', start, { once: true });
// Fallback in case app.js is still loading remote data or errored
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => setTimeout(start, 1500), { once: true });
} else {
  setTimeout(start, 1500);
}
