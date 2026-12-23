<template>
  <footer ref="root" class="footer">
    <div ref="box" :class="['phys', { 'is-grab': grabbing }]">
      <p class="phys-hint">
        <i class="fa-solid fa-hand-pointer"></i>
        {{ isCoarsePointer ? $t('footer.hintTouch') : $t('footer.hint') }}
      </p>

      <span
        v-for="(item, idx) in tokens"
        :key="idx"
        :ref="(el) => setElRef(el as HTMLElement | null, idx)"
        :class="['phys-el', item.cls]"
      >
        <i v-if="item.icon" :class="item.icon"></i>{{ item.t }}
      </span>
    </div>

    <div class="footer-row">
      <span>© 2026 Gunda Venkata Sai · {{ $t('footer.built') }}</span>
      <div class="socials">
        <a
          v-for="s in SOCIALS"
          :key="s.label"
          :href="s.url"
          target="_blank"
          rel="noopener"
          :aria-label="s.label"
        >
          <i :class="s.icon"></i>
        </a>
      </div>
      <a href="#top" class="totop" @click.prevent="scrollToTarget(0)">
        {{ $t('footer.top') }} <i class="fa-solid fa-arrow-up"></i>
      </a>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { onUnmounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Matter from 'matter-js';
import { SOCIALS } from '../data/profile';
import { isCoarsePointer, scrollToTarget } from '../composables/useLenis';

interface PhysToken {
  t: string;
  cls: string;
  icon?: string;
}

const makeWord = (word: string, baseCls: string): PhysToken[] =>
  word.split('').map((ch, idx) => ({
    t: ch,
    cls: `phys-letter ${idx === 0 ? 'is-accent' : baseCls}`,
  }));

const tokens: PhysToken[] = [
  ...makeWord('VENKATA', 'is-ink'),
  { t: 'S', cls: 'phys-letter is-accent' },
  { t: 'A', cls: 'phys-letter is-outline' },
  { t: 'I', cls: 'phys-letter is-ink' },
  { t: 'React', icon: 'fa-brands fa-react', cls: 'phys-pill is-accent-pill' },
  { t: 'Node.js', icon: 'fa-brands fa-node-js', cls: 'phys-pill' },
  { t: 'FastAPI', icon: 'fa-solid fa-bolt', cls: 'phys-pill' },
  { t: 'GSAP', icon: 'fa-solid fa-wand-magic-sparkles', cls: 'phys-pill is-ink-pill' },
  { t: '', icon: 'fa-solid fa-star', cls: 'phys-dot' },
  { t: '', icon: 'fa-solid fa-heart', cls: 'phys-dot is-accent-dot' },
];

const root = ref<HTMLElement | null>(null);
const box = ref<HTMLElement | null>(null);
const elRefs: HTMLElement[] = [];
const grabbing = ref(false);

function setElRef(el: HTMLElement | null, idx: number) {
  if (el) elRefs[idx] = el;
}

const { Engine, Bodies, Body, Composite, Mouse, MouseConstraint, Events } = Matter;

let engine: Matter.Engine | null = null;
let walls: Matter.Body[] = [];
const activeBodies: { body: Matter.Body; el: HTMLElement; w: number; h: number }[] = [];
let st: ScrollTrigger | null = null;
let tickFn: ((time: number, dt: number) => void) | null = null;
const dropTimers: number[] = [];
let dropped = false;

function rebuildWalls() {
  if (!box.value || !engine) return;
  const w = box.value.clientWidth;
  const h = box.value.clientHeight;
  if (walls.length) Composite.remove(engine.world, walls);
  walls = [
    Bodies.rectangle(w / 2, h + 200, w * 3, 400, { isStatic: true }),
    Bodies.rectangle(-200, h / 2 - 600, 400, h * 4, { isStatic: true }),
    Bodies.rectangle(w + 200, h / 2 - 600, 400, h * 4, { isStatic: true }),
    Bodies.rectangle(w / 2, -1800, w * 3, 400, { isStatic: true }),
  ];
  Composite.add(engine.world, walls);
}

function spawnPoint(w: number, h: number) {
  const bw = box.value?.clientWidth || 800;
  const margin = Math.min(w / 2 + 12, bw / 2);
  return {
    x: margin + Math.random() * Math.max(0, bw - margin * 2),
    y: -h / 2 - 30 - Math.random() * 60,
  };
}

function dropTokens() {
  if (dropped || !engine) return;
  dropped = true;
  const order = tokens.map((_, i) => i).sort(() => Math.random() - 0.5);
  order.forEach((idx, seq) => {
    const timer = window.setTimeout(() => {
      if (!engine) return;
      const el = elRefs[idx];
      if (!el) return;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const isDot = el.classList.contains('phys-dot');
      const { x, y } = spawnPoint(w, h);
      const body = isDot
        ? Bodies.circle(x, y, w / 2, { restitution: 0.6, friction: 0.2, density: 0.002 })
        : Bodies.rectangle(x, y, w, h, {
            chamfer: { radius: Math.min(w, h) * 0.18 },
            restitution: 0.25,
            friction: 0.35,
            density: 0.0018,
          });
      Body.setAngle(body, (Math.random() - 0.5) * 0.8);
      Composite.add(engine.world, body);
      activeBodies.push({ body, el, w, h });
      el.style.transform = `translate(${x - w / 2}px, ${y - h / 2}px)`;
      gsap.to(el, { opacity: 1, duration: 0.2 });
    }, seq * 40);
    dropTimers.push(timer);
  });
}

function syncDom() {
  if (!box.value) return;
  const bw = box.value.clientWidth;
  const bh = box.value.clientHeight;
  activeBodies.forEach(({ body, el, w, h }) => {
    if (
      body.position.y > bh + 300 ||
      body.position.x < -300 ||
      body.position.x > bw + 300 ||
      body.position.y < -1500
    ) {
      const pt = spawnPoint(w, h);
      Body.setPosition(body, pt);
      Body.setVelocity(body, { x: 0, y: 0 });
      Body.setAngularVelocity(body, 0);
    }
    el.style.transform = `translate(${body.position.x - w / 2}px, ${body.position.y - h / 2}px) rotate(${body.angle}rad)`;
  });
}

function shakeAll() {
  activeBodies.forEach(({ body }) => {
    Body.applyForce(body, body.position, {
      x: (Math.random() - 0.5) * 0.08 * body.mass,
      y: -0.12 * body.mass,
    });
  });
}

function init() {
  if (!box.value) return;
  engine = Engine.create({
    gravity: { y: 1.1 },
    positionIterations: 10,
    velocityIterations: 8,
  });
  rebuildWalls();

  if (isCoarsePointer) {
    box.value.addEventListener('click', shakeAll);
  } else {
    const mouse = Mouse.create(box.value);
    const mc = MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.2, render: { visible: false } },
    });
    // Allow Lenis wheel scroll inside canvas
    const mouseAny = mouse as unknown as { element: HTMLElement; mousewheel: EventListener };
    mouseAny.element.removeEventListener('wheel', mouseAny.mousewheel);
    mouseAny.element.removeEventListener('mousewheel', mouseAny.mousewheel);
    mouseAny.element.removeEventListener('DOMMouseScroll', mouseAny.mousewheel);

    Composite.add(engine.world, mc);
    Events.on(mc, 'startdrag', () => {
      grabbing.value = true;
    });
    Events.on(mc, 'enddrag', () => {
      grabbing.value = false;
    });
  }

  st = ScrollTrigger.create({
    trigger: root.value,
    start: 'top 98%',
    once: true,
    onEnter: dropTokens,
  });

  tickFn = (_time, dt) => {
    if (dropped && engine) {
      Engine.update(engine, Math.min(dt, 16.6));
      syncDom();
    }
  };
  gsap.ticker.add(tickFn);
  window.addEventListener('resize', rebuildWalls);
}

onUnmounted(() => {
  if (tickFn) gsap.ticker.remove(tickFn);
  dropTimers.forEach(clearTimeout);
  st?.kill();
  window.removeEventListener('resize', rebuildWalls);
  if (box.value && isCoarsePointer) box.value.removeEventListener('click', shakeAll);
  if (engine) {
    Composite.clear(engine.world, false);
    Engine.clear(engine);
  }
});

defineExpose({ init });
</script>
