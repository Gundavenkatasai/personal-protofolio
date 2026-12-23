<template>
  <Teleport to="body">
    <div
      v-show="visible"
      class="pm"
      role="dialog"
      aria-modal="true"
      :aria-label="article ? article.title : ''"
      @click.self="close"
    >
      <div ref="floodEl" class="pm-flood" @click="close"></div>

      <div v-if="article" ref="panelEl" class="pm-panel is-article">
        <button type="button" class="pm-close" :aria-label="$t('modal.close')" @click="close">
          <i class="fa-solid fa-xmark"></i>
        </button>

        <div class="pm-stage">
          <img :src="article.cover" :alt="article.title" />
        </div>

        <p class="pm-type">
          <span class="pm-new">{{ article.tags[0] }}</span>
          {{ article.date }} · {{ article.minutes }} {{ $t('blog.min') }}
        </p>

        <h3 class="pm-title">{{ article.title }}</h3>

        <div style="display: grid; gap: 14px; color: var(--muted); font-size: 16px; line-height: 1.7">
          <p v-for="(para, pIdx) in article.body" :key="pIdx">{{ para }}</p>
        </div>

        <div class="pm-actions">
          <a
            v-if="article.liveUrl"
            :href="article.liveUrl"
            target="_blank"
            rel="noopener"
            class="btn btn-accent"
          >
            <i class="fa-solid fa-arrow-up-right-from-square"></i> {{ $t('modal.live') }}
          </a>
          <a
            v-if="article.repoUrl"
            :href="article.repoUrl"
            target="_blank"
            rel="noopener"
            class="btn btn-ghost"
          >
            <i class="fa-brands fa-github"></i> {{ $t('modal.code') }}
          </a>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import gsap from 'gsap';
import { getLenis } from '../composables/useLenis';
import { closeNoteModal, noteModalState } from '../composables/useModal';

const floodEl = ref<HTMLElement | null>(null);
const panelEl = ref<HTMLElement | null>(null);
const visible = ref(false);
const article = computed(() => noteModalState.article);

let tl: gsap.core.Timeline | null = null;

async function open() {
  visible.value = true;
  getLenis()?.stop();
  document.documentElement.classList.add('pm-open');
  await nextTick();

  const { x, y } = noteModalState.origin;
  const maxRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 40;

  tl?.kill();
  tl = gsap.timeline();
  tl.fromTo(
    floodEl.value,
    { clipPath: `circle(0px at ${x}px ${y}px)` },
    { clipPath: `circle(${maxRadius}px at ${x}px ${y}px)`, duration: 0.85, ease: 'power3.inOut' },
    0
  ).fromTo(
    panelEl.value,
    { opacity: 0, scale: 0.94, y: 26 },
    { opacity: 1, scale: 1, y: 0, duration: 0.85, ease: 'expo.out' },
    0.3
  );
}

function close() {
  if (!visible.value) return;
  const { x, y } = noteModalState.origin;
  tl?.kill();
  tl = gsap.timeline({
    onComplete: () => {
      visible.value = false;
      closeNoteModal();
      document.documentElement.classList.remove('pm-open');
      getLenis()?.start();
    },
  });
  tl.to(panelEl.value, { opacity: 0, scale: 0.96, duration: 0.35, ease: 'power2.in' }, 0).to(
    floodEl.value,
    { clipPath: `circle(0px at ${x}px ${y}px)`, duration: 0.55, ease: 'power3.inOut' },
    0.1
  );
}

const onKeydown = (e: KeyboardEvent) => {
  if (visible.value && e.key === 'Escape') close();
};

watch(
  () => noteModalState.open,
  (isOpen) => {
    if (isOpen && !visible.value) open();
  }
);

onMounted(() => window.addEventListener('keydown', onKeydown));
onUnmounted(() => window.removeEventListener('keydown', onKeydown));
</script>
