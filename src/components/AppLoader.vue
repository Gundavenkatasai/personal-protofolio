<template>
  <div
    ref="el"
    class="loader"
    role="progressbar"
    :aria-valuenow="pct"
    aria-valuemin="0"
    aria-valuemax="100"
    aria-label="Loading"
  >
    <div class="loader-cols" aria-hidden="true">
      <span v-for="n in 5" :key="n" class="loader-col"></span>
    </div>

    <div ref="inner" class="loader-inner">
      <svg
        ref="svg"
        class="loader-svg"
        :viewBox="viewBox"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <clipPath :id="clipId">
            <text
              v-for="(word, idx) in words"
              :key="word"
              x="0"
              :y="lineY(idx)"
              text-anchor="middle"
              class="loader-word"
            >
              {{ word }}
            </text>
          </clipPath>
        </defs>

        <g :clip-path="`url(#${clipId})`">
          <g :transform="`translate(0 ${waveY})`">
            <path ref="wave2" :d="buildWave(170, 14)" class="loader-wave loader-wave-back" />
            <path ref="wave1" :d="buildWave(240, 18)" class="loader-wave" />
          </g>
        </g>

        <text
          v-for="(word, idx) in words"
          :key="'o' + word"
          x="0"
          :y="lineY(idx)"
          text-anchor="middle"
          class="loader-word loader-word-outline"
        >
          {{ word }}
        </text>
      </svg>

      <p class="loader-pct">
        <span>{{ pct }}</span>%
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import gsap from 'gsap';

const props = defineProps<{
  progress: number;
}>();

const el = ref<HTMLElement | null>(null);
const inner = ref<HTMLElement | null>(null);
const svg = ref<SVGSVGElement | null>(null);
const wave1 = ref<SVGPathElement | null>(null);
const wave2 = ref<SVGPathElement | null>(null);

const pct = ref(0);
const fill = ref(0);
const counterObj = { p: 0 };

const words = ['GUNDA', 'VENKATA', 'SAI'];
const clipId = `ldr-clip-${Math.random().toString(36).slice(2, 8)}`;
const fontSize = 200;
const lineStep = fontSize * 1.05;
const lineY = (idx: number) => fontSize * 0.86 + idx * lineStep;

const box = ref({ x: -340, y: 0, w: 680, h: 536 });
const viewBox = computed(() => `${box.value.x - 6} ${box.value.y - 6} ${box.value.w + 12} ${box.value.h + 12}`);

function buildWave(period: number, amp: number): string {
  const start = -900;
  const end = 900 + period * 2;
  let d = `M${start} 0`;
  for (let x = start; x < end; x += period) {
    d += ` Q${x + period / 4} ${-amp} ${x + period / 2} 0 T${x + period} 0`;
  }
  return `${d} V2000 H${start} Z`;
}

const waveY = computed(() => {
  const b = box.value;
  const t = Math.min(fill.value, 1.08);
  return b.y + b.h + 24 - (b.h + 48) * t;
});

watch(
  () => props.progress,
  (val) => {
    gsap.to(counterObj, {
      p: val * 100,
      duration: 0.6,
      ease: 'power2.out',
      overwrite: true,
      onUpdate: () => {
        pct.value = Math.round(counterObj.p);
        fill.value = counterObj.p / 100;
      },
    });
  }
);

let waveTl: gsap.core.Timeline | undefined;

function measureBounds() {
  try {
    const outlines = svg.value?.querySelectorAll('.loader-word-outline');
    if (!outlines?.length) return;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    outlines.forEach((node) => {
      const b = (node as SVGGraphicsElement).getBBox();
      minX = Math.min(minX, b.x);
      minY = Math.min(minY, b.y);
      maxX = Math.max(maxX, b.x + b.width);
      maxY = Math.max(maxY, b.y + b.height);
    });
    if (Number.isFinite(minX) && maxX > minX) {
      box.value = { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
    }
  } catch {
    // ignore
  }
}

onMounted(() => {
  measureBounds();
  document.fonts?.ready?.then(measureBounds);

  if (wave1.value && wave2.value && svg.value) {
    waveTl = gsap.timeline({ repeat: -1 }).fromTo(wave1.value, { x: 0 }, { x: -240, duration: 2.2, ease: 'none' }, 0);
    gsap.fromTo(wave2.value, { x: -170 }, { x: 0, duration: 3, ease: 'none', repeat: -1 });
    gsap.from(svg.value, { yPercent: 12, opacity: 0, duration: 1, ease: 'expo.out' });
    gsap.from('.loader-pct', { opacity: 0, y: 10, duration: 0.8, delay: 0.3, ease: 'power3.out' });
  }
});

onUnmounted(() => {
  waveTl?.kill();
  if (wave1.value && wave2.value) {
    gsap.killTweensOf([wave1.value, wave2.value]);
  }
});

function leave() {
  return gsap
    .timeline()
    .to(fill, { value: 1.08, duration: 0.35, ease: 'power2.out' })
    .to(inner.value, { yPercent: -10, opacity: 0, duration: 0.55, ease: 'power3.in' }, '+=0.1')
    .set(el.value, { backgroundColor: 'transparent' })
    .to('.loader-col', { yPercent: -101, duration: 0.85, stagger: 0.07, ease: 'expo.inOut' }, '-=0.15')
    .set(el.value, { display: 'none' });
}

defineExpose({ leave });
</script>
