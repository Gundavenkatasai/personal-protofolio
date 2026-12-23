<template>
  <section ref="root" class="work" id="work">
    <div ref="stage" class="work-stage">
      <div class="work-title" aria-hidden="true">
        <p class="label">
          <i class="fa-solid fa-layer-group"></i>
          {{ $t('work.label') }} · {{ filtered.length }} {{ $t('work.projects') }}
        </p>
        <h2 :key="hoveredName || 'default'" :class="['work-h', { 'is-project': Boolean(hoveredName) }]">
          <template v-if="hoveredName">{{ hoveredName }}</template>
          <template v-else>
            {{ $t('work.title1') }} <span class="accent">{{ $t('work.title2') }}</span>
          </template>
        </h2>
      </div>

      <div ref="world" class="g3d">
        <a
          v-for="(item, idx) in tunnelItems"
          :key="item.key"
          :ref="(el) => setItemRef(el as HTMLElement | null, idx)"
          class="g3d-item"
          :href="item.p.url || item.p.codeUrl"
          :data-cursor="$t('work.view')"
          @click.prevent="openProjectModal(item.p, filtered, $event)"
          @mouseenter="hoveredName = item.p.name"
          @mouseleave="hoveredName = ''"
        >
          <div class="g3d-card">
            <div class="g3d-img">
              <img :src="item.p.gallery[0]" :alt="item.p.name" decoding="async" draggable="false" />
            </div>
            <div class="g3d-meta">
              <span>{{ item.p.name }}</span>
              <span class="g3d-meta-r">
                <span :class="['g3d-badge', { 'is-repo': !item.p.url }]">
                  <i :class="item.p.url ? 'fa-solid fa-bolt' : 'fa-brands fa-github'"></i>
                  {{ item.p.url ? $t('work.liveBadge') : $t('work.repoBadge') }}
                </span>
                <i :class="CATEGORY_ICONS[item.p.f[0]]"></i>
              </span>
            </div>
          </div>
        </a>
      </div>

      <div class="work-ui">
        <div class="work-filters">
          <button
            v-for="filter in PROJECT_FILTERS"
            :key="filter.key"
            type="button"
            :class="['chip', { 'is-active': activeFilter === filter.key }]"
            @click="switchFilter(filter.key)"
          >
            <i :class="filter.icon"></i> {{ $t('work.filters.' + filter.key) }}
          </button>
        </div>
        <p class="work-hint">
          <i class="fa-solid fa-computer-mouse"></i> {{ $t('work.hint') }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CATEGORY_ICONS,
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectFilter,
  type ProjectItem,
} from '../data/projects';
import { isCoarsePointer } from '../composables/useLenis';
import { openProjectModal } from '../composables/useModal';

interface TunnelCard {
  key: string;
  p: ProjectItem;
  i: number;
  side: number;
  ax: number;
  ay: number;
  ry: number;
  ph: number;
  sp: number;
}

const root = ref<HTMLElement | null>(null);
const stage = ref<HTMLElement | null>(null);
const world = ref<HTMLElement | null>(null);
const activeFilter = ref<ProjectFilter>('all');
const hoveredName = ref('');
const itemEls: HTMLElement[] = [];

function setItemRef(el: HTMLElement | null, idx: number) {
  if (el) itemEls[idx] = el;
}

const filtered = computed(() =>
  PROJECTS.filter((p) => activeFilter.value === 'all' || p.f.includes(activeFilter.value))
);

function createRng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 0x7fffffff) - 1) / 0x7ffffffe;
}

const tunnelItems = ref<TunnelCard[]>([]);

function rebuildTunnel() {
  const list = filtered.value;
  const repeated: ProjectItem[] = [];
  let idx = 0;
  while (repeated.length < Math.max(16, list.length)) {
    repeated.push(list[idx % list.length]);
    idx++;
  }
  const rng = createRng(list.length * 97 + activeFilter.value.length * 13 + 7);
  tunnelItems.value = repeated.map((p, i) => {
    const side = i % 2 ? 1 : -1;
    const ySide = i % 4 < 2 ? -1 : 1;
    return {
      key: `${activeFilter.value}-${i}`,
      p,
      i,
      side,
      ax: 0.25 + rng() * 0.18,
      ay: ySide * (0.19 + rng() * 0.12),
      ry: -side * (6 + rng() * 14),
      ph: rng() * Math.PI * 2,
      sp: 0.6 + rng() * 0.6,
    };
  });
}

rebuildTunnel();

let flyOffset = 0;
let floatTime = 0;
let prevProgress = 0;
let isVisible = false;
let tickFn: ((time: number, deltaTime: number) => void) | null = null;
let ctx: gsap.Context | undefined;
let io: IntersectionObserver | null = null;

const mouse = { x: 0, y: 0, sx: 0, sy: 0 };

const onMouseMove = (e: MouseEvent) => {
  mouse.x = e.clientX / window.innerWidth - 0.5;
  mouse.y = e.clientY / window.innerHeight - 0.5;
};

function initialOffset(): number {
  const w = stage.value?.clientWidth || window.innerWidth;
  const mobile = w < 760;
  const gap = mobile ? 300 : 420;
  const depth = mobile ? 2000 : 2800;
  return tunnelItems.value.length * gap + depth - (mobile ? 500 : 650);
}

function renderFrame(_time: number, deltaTime: number) {
  if (!isVisible || !stage.value || !world.value) return;
  const w = world.value.clientWidth;
  const h = world.value.clientHeight;
  const mobile = w < 760;
  const count = tunnelItems.value.length;
  const gap = mobile ? 300 : 420;
  const near = mobile ? 220 : 320;
  const far = mobile ? 2000 : 2800;
  const span = count * gap + far + near;

  if (!hoveredName.value) {
    flyOffset += (deltaTime / 16.67) * 1.6;
    floatTime += deltaTime * 0.001;
  }
  mouse.sx += (mouse.x - mouse.sx) * 0.06;
  mouse.sy += (mouse.y - mouse.sy) * 0.06;

  world.value.style.transform = `translate3d(${(-mouse.sx * 60).toFixed(2)}px, ${(-mouse.sy * 40).toFixed(2)}px, 0) rotateX(${(mouse.sy * -8).toFixed(2)}deg) rotateY(${(mouse.sx * 12).toFixed(2)}deg)`;

  tunnelItems.value.forEach((item, idx) => {
    const el = itemEls[idx];
    if (!el) return;
    let z = (((-item.i * gap + flyOffset) % span) + span) % span;
    z = z - span + near;

    const fadeFar = Math.min(1, Math.max(0, (z + far) / 900));
    const fadeNear = Math.min(1, Math.max(0, (near - z) / (near * 0.9)));
    const opacity = Math.min(fadeFar, fadeNear);

    const x = item.side * item.ax * w * (mobile ? 1.15 : 1) + Math.sin(floatTime * 0.6 * item.sp + item.ph) * 22;
    const y = item.ay * h + Math.cos(floatTime * 0.5 * item.sp + item.ph) * 26;
    const rz = Math.sin(floatTime * 0.4 + item.ph) * 3;

    el.style.opacity = opacity.toFixed(3);
    el.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';
    el.style.transform = `translate3d(-50%, -50%, 0) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${item.ry}deg) rotateZ(${rz.toFixed(2)}deg)`;
    el.style.zIndex = String(Math.round(z + span));
  });
}

function init() {
  if (!root.value || !stage.value) return;
  flyOffset = initialOffset();

  ctx = gsap.context(() => {
    ScrollTrigger.create({
      trigger: root.value,
      start: 'top top',
      end: '+=260%',
      pin: stage.value,
      onEnter: () => {
        flyOffset = initialOffset();
      },
      onUpdate: (self) => {
        const diff = self.progress - prevProgress;
        prevProgress = self.progress;
        flyOffset += diff * 9000;
      },
    });

    gsap.from('.work-ui', {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: { trigger: root.value, start: 'top 60%' },
    });
  }, root.value);

  io = new IntersectionObserver(
    ([entry]) => {
      isVisible = entry.isIntersecting;
    },
    { rootMargin: '200px' }
  );
  io.observe(root.value);

  tickFn = (time, dt) => renderFrame(time, dt);
  gsap.ticker.add(tickFn);

  if (!isCoarsePointer) {
    window.addEventListener('mousemove', onMouseMove);
  }
}

async function switchFilter(filter: ProjectFilter) {
  if (filter === activeFilter.value) return;
  await gsap.to(itemEls.filter(Boolean), { scale: 0.6, opacity: 0, duration: 0.25, stagger: 0.01 });
  itemEls.length = 0;
  activeFilter.value = filter;
  rebuildTunnel();
  await nextTick();
  flyOffset = initialOffset();
  if (world.value) {
    gsap.fromTo(world.value, { scale: 0.85 }, { scale: 1, duration: 0.8, ease: 'expo.out' });
  }
}

onUnmounted(() => {
  ctx?.revert();
  io?.disconnect();
  if (tickFn) gsap.ticker.remove(tickFn);
  window.removeEventListener('mousemove', onMouseMove);
});

defineExpose({ init });
</script>
