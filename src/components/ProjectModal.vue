<template>
  <Teleport to="body">
    <div
      v-show="visible"
      ref="rootEl"
      class="pm"
      role="dialog"
      aria-modal="true"
      :aria-label="project ? project.name : ''"
      @click.self="close"
    >
      <svg class="pm-defs" aria-hidden="true">
        <filter id="pm-water" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence
            ref="turbEl"
            type="fractalNoise"
            baseFrequency="0.01 0.04"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            ref="dispEl"
            in="SourceGraphic"
            in2="noise"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      <div class="pm-rings" aria-hidden="true">
        <span
          v-for="n in 4"
          :key="n"
          :ref="(el) => setRingRef(el as HTMLElement | null, n - 1)"
          class="pm-ring"
        ></span>
      </div>

      <div ref="floodEl" class="pm-flood" @click="close"></div>

      <div v-if="project" ref="panelEl" class="pm-panel">
        <button type="button" class="pm-close" :aria-label="$t('modal.close')" @click="close">
          <i class="fa-solid fa-xmark"></i>
        </button>

        <div class="pm-media">
          <div ref="stageEl" class="pm-stage">
            <img :key="activeImage" :src="activeImage" :alt="project.name" />
          </div>

          <div v-if="project.gallery.length > 1" class="pm-thumbs">
            <button
              v-for="(src, idx) in project.gallery"
              :key="src"
              type="button"
              :class="['pm-thumb', { 'is-active': idx === thumbIdx }]"
              :aria-label="`${$t('modal.gallery')} ${idx + 1}`"
              @click="selectThumb(idx)"
            >
              <img :src="src" alt="" loading="lazy" />
            </button>
          </div>
        </div>

        <div class="pm-info">
          <p class="pm-type">
            <span v-if="project.isNew" class="pm-new">{{ $t('work.new') }}</span>
            <i :class="CATEGORY_ICONS[project.f[0]]"></i>
            {{ pickLocalized(project.type) }}
          </p>

          <h3 class="pm-title">{{ project.name }}</h3>
          <p class="pm-desc">{{ pickLocalized(project.desc) }}</p>

          <div class="pm-block">
            <p class="pm-k">{{ $t('modal.highlights') }}</p>
            <ul class="pm-highlights">
              <li v-for="(bullet, bIdx) in pickLocalized(project.highlights)" :key="bIdx">
                <i class="fa-solid fa-bolt"></i>
                <span>{{ bullet }}</span>
              </li>
            </ul>
          </div>

          <div class="pm-block">
            <p class="pm-k">{{ $t('modal.stack') }}</p>
            <div class="pm-chips">
              <span v-for="tech in project.stack" :key="tech">{{ tech }}</span>
            </div>
          </div>

          <div class="pm-actions">
            <a
              v-if="project.url"
              :href="project.url"
              target="_blank"
              rel="noopener"
              class="btn btn-accent"
            >
              <i class="fa-solid fa-arrow-up-right-from-square"></i> {{ $t('modal.live') }}
            </a>
            <a
              v-if="project.codeUrl"
              :href="project.codeUrl"
              target="_blank"
              rel="noopener"
              class="btn btn-ghost"
            >
              <i class="fa-brands fa-github"></i> {{ $t('modal.code') }}
            </a>
          </div>

          <div class="pm-nav">
            <button type="button" class="pm-arrow" :aria-label="$t('modal.prev')" @click="stepProject(-1)">
              <i class="fa-solid fa-arrow-left"></i>
            </button>
            <span class="pm-count">
              {{ String(projectModalState.index + 1).padStart(2, '0') }} /
              {{ String(projectModalState.list.length).padStart(2, '0') }}
            </span>
            <button type="button" class="pm-arrow" :aria-label="$t('modal.next')" @click="stepProject(1)">
              <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import gsap from 'gsap';
import { CATEGORY_ICONS } from '../data/projects';
import { pickLocalized } from '../data/i18n';
import { getLenis } from '../composables/useLenis';
import { closeProjectModal, projectModalState } from '../composables/useModal';

const rootEl = ref<HTMLElement | null>(null);
const floodEl = ref<HTMLElement | null>(null);
const panelEl = ref<HTMLElement | null>(null);
const stageEl = ref<HTMLElement | null>(null);
const turbEl = ref<SVGFETurbulenceElement | null>(null);
const dispEl = ref<SVGFEDisplacementMapElement | null>(null);
const ringEls: HTMLElement[] = [];

function setRingRef(el: HTMLElement | null, idx: number) {
  if (el) ringEls[idx] = el;
}

const visible = ref(false);
const thumbIdx = ref(0);
const project = computed(() => projectModalState.list[projectModalState.index] || null);
const activeImage = computed(() => {
  const p = project.value;
  if (!p) return '';
  return p.gallery[thumbIdx.value] || p.gallery[0] || '';
});

function playWaterRipple(target: HTMLElement | null, startScale = 140, duration = 1.4) {
  const state = { s: startScale, f: 0.035 };
  gsap.killTweensOf(state);
  if (target) gsap.set(target, { filter: 'url(#pm-water)' });

  return gsap.to(state, {
    s: 0,
    f: 0.004,
    duration,
    ease: 'power3.out',
    onUpdate: () => {
      dispEl.value?.setAttribute('scale', state.s.toFixed(1));
      turbEl.value?.setAttribute('baseFrequency', `${(state.f * 0.4).toFixed(4)} ${state.f.toFixed(4)}`);
    },
    onComplete: () => {
      if (target) gsap.set(target, { filter: 'none' });
    },
  });
}

let modalTl: gsap.core.Timeline | null = null;

async function open() {
  visible.value = true;
  thumbIdx.value = 0;
  getLenis()?.stop();
  document.documentElement.classList.add('pm-open');
  await nextTick();

  const { x, y } = projectModalState.origin;
  const maxRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 40;

  modalTl?.kill();
  modalTl = gsap.timeline();

  gsap.set(ringEls, { left: x, top: y, scale: 0, opacity: 0.9 });
  modalTl
    .to(ringEls, {
      scale: (idx: number) => 6 + idx * 4,
      opacity: 0,
      duration: 1.4,
      stagger: 0.12,
      ease: 'power2.out',
    }, 0)
    .fromTo(
      floodEl.value,
      { clipPath: `circle(0px at ${x}px ${y}px)` },
      { clipPath: `circle(${maxRadius}px at ${x}px ${y}px)`, duration: 0.95, ease: 'power3.inOut' },
      0.05
    )
    .fromTo(
      panelEl.value,
      { opacity: 0, scale: 0.94, y: 30 },
      { opacity: 1, scale: 1, y: 0, duration: 1, ease: 'expo.out' },
      0.45
    )
    .add(() => playWaterRipple(panelEl.value, 160, 1.6), 0.45);

  if (panelEl.value) {
    panelEl.value.scrollTop = 0;
    modalTl.from(
      panelEl.value.querySelectorAll('.pm-info > *'),
      { y: 18, opacity: 0, duration: 0.5, stagger: 0.035, ease: 'power3.out', clearProps: 'transform,opacity' },
      0.55
    );
  }
}

function close() {
  if (!visible.value) return;
  const { x, y } = projectModalState.origin;
  modalTl?.kill();
  const state = { s: 0 };
  if (panelEl.value) gsap.set(panelEl.value, { filter: 'url(#pm-water)' });

  modalTl = gsap.timeline({
    onComplete: () => {
      visible.value = false;
      closeProjectModal();
      document.documentElement.classList.remove('pm-open');
      getLenis()?.start();
    },
  });

  modalTl
    .to(state, {
      s: 120,
      duration: 0.45,
      ease: 'power2.in',
      onUpdate: () => {
        dispEl.value?.setAttribute('scale', state.s.toFixed(1));
      },
    }, 0)
    .to(panelEl.value, { opacity: 0, scale: 0.96, duration: 0.45, ease: 'power2.in' }, 0)
    .to(
      floodEl.value,
      { clipPath: `circle(0px at ${x}px ${y}px)`, duration: 0.7, ease: 'power3.inOut' },
      0.2
    );
}

function selectThumb(idx: number) {
  if (idx === thumbIdx.value) return;
  thumbIdx.value = idx;
  nextTick(() => playWaterRipple(stageEl.value, 90, 1.1));
}

function stepProject(delta: number) {
  const len = projectModalState.list.length;
  if (!len) return;
  projectModalState.index = (projectModalState.index + delta + len) % len;
  thumbIdx.value = 0;
  nextTick(() => {
    playWaterRipple(panelEl.value, 110, 1.2);
    if (panelEl.value) {
      panelEl.value.scrollTop = 0;
      gsap.from(panelEl.value.querySelectorAll('.pm-info > *'), {
        x: 24 * delta,
        opacity: 0,
        duration: 0.45,
        stagger: 0.03,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }
  });
}

const onKeydown = (e: KeyboardEvent) => {
  if (!visible.value) return;
  if (e.key === 'Escape') close();
  else if (e.key === 'ArrowRight') stepProject(1);
  else if (e.key === 'ArrowLeft') stepProject(-1);
};

watch(
  () => projectModalState.open,
  (isOpen) => {
    if (isOpen && !visible.value) open();
  }
);

onMounted(() => window.addEventListener('keydown', onKeydown));
onUnmounted(() => window.removeEventListener('keydown', onKeydown));
</script>
