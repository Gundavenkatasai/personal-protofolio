<template>
  <template v-if="!isCoarsePointer">
    <canvas ref="trailEl" class="cursor-trail" aria-hidden="true"></canvas>
    <div
      ref="curEl"
      :class="['cursor', { 'is-hover': isHover, 'is-label': Boolean(label), 'is-down': isDown }]"
      aria-hidden="true"
    >
      <svg class="cursor-arrow" viewBox="0 0 32 32" width="32" height="32">
        <path
          d="M4 3 L27 15 L16.5 17.5 L12 28 Z"
          fill="var(--accent)"
          stroke="var(--fg)"
          stroke-width="2"
          stroke-linejoin="round"
        />
      </svg>
      <span class="cursor-label">{{ label }}</span>
    </div>
  </template>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import gsap from 'gsap';
import { isCoarsePointer } from '../composables/useLenis';

const TRAIL_MS = 420;

const trailEl = ref<HTMLCanvasElement | null>(null);
const curEl = ref<HTMLElement | null>(null);
const isHover = ref(false);
const label = ref('');
const isDown = ref(false);

interface TrailPt {
  x: number;
  y: number;
  t: number;
}

const points: TrailPt[] = [];
let ctx: CanvasRenderingContext2D | null = null;
let moveX: ((v: number) => void) | null = null;
let moveY: ((v: number) => void) | null = null;
let tickFn: (() => void) | null = null;

function resizeCanvas() {
  if (!trailEl.value || !ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  trailEl.value.width = window.innerWidth * dpr;
  trailEl.value.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

const onMove = (e: MouseEvent) => {
  moveX?.(e.clientX);
  moveY?.(e.clientY);
  points.push({ x: e.clientX, y: e.clientY, t: performance.now() });
};

const onDown = () => {
  isDown.value = true;
};

const onUp = () => {
  isDown.value = false;
};

const onOver = (e: MouseEvent) => {
  const target = e.target as HTMLElement | null;
  if (!target) return;
  isHover.value = Boolean(target.closest('a, button, input, textarea, summary, [data-cursor], .sbar'));
  const labeled = target.closest('[data-cursor]') as HTMLElement | null;
  label.value = labeled?.dataset.cursor || '';
};

onMounted(() => {
  if (isCoarsePointer || !trailEl.value || !curEl.value) return;
  ctx = trailEl.value.getContext('2d');
  resizeCanvas();

  moveX = gsap.quickTo(curEl.value, 'x', { duration: 0.12, ease: 'power3' });
  moveY = gsap.quickTo(curEl.value, 'y', { duration: 0.12, ease: 'power3' });

  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mousedown', onDown);
  window.addEventListener('mouseup', onUp);
  document.addEventListener('mouseover', onOver);

  tickFn = () => {
    if (!ctx) return;
    const now = performance.now();
    while (points.length && now - points[0].t > TRAIL_MS) {
      points.shift();
    }
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    if (points.length < 2) return;

    ctx.lineCap = 'round';
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#ff2d20';
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const alpha = 1 - (now - curr.t) / TRAIL_MS;
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.lineWidth = 1 + Math.max(0, alpha) * 5;
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + curr.x) / 2, (prev.y + curr.y) / 2);
      ctx.lineTo(curr.x, curr.y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };

  gsap.ticker.add(tickFn);
});

onUnmounted(() => {
  if (isCoarsePointer) return;
  if (tickFn) gsap.ticker.remove(tickFn);
  window.removeEventListener('resize', resizeCanvas);
  window.removeEventListener('mousemove', onMove);
  window.removeEventListener('mousedown', onDown);
  window.removeEventListener('mouseup', onUp);
  document.removeEventListener('mouseover', onOver);
});
</script>
