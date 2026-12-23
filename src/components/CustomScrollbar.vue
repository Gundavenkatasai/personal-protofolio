<template>
  <div
    v-if="!isCoarsePointer"
    ref="bar"
    :class="['sbar', { 'is-active': active || dragging, 'is-dragging': dragging }]"
    @mousedown="onTrackDown"
    @mouseenter="active = true"
    @mouseleave="active = false"
  >
    <div
      class="sbar-thumb"
      :style="{ height: thumbHeight + 'px', transform: `translateY(${thumbOffset}px)` }"
      @mousedown.stop="onThumbDown"
    >
      <span class="sbar-pct">{{ Math.round(scrollState.progress * 100) }}%</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { isCoarsePointer, scrollState, scrollToTarget } from '../composables/useLenis';

const bar = ref<HTMLElement | null>(null);
const barHeight = ref(window.innerHeight);
const active = ref(false);
const dragging = ref(false);
let grabOffset = 0;

const docHeight = computed(() => scrollState.max + window.innerHeight);
const thumbHeight = computed(() => Math.max(60, (window.innerHeight / docHeight.value) * barHeight.value));
const thumbOffset = computed(() => scrollState.progress * (barHeight.value - thumbHeight.value));

function clientYToScroll(clientY: number): number {
  if (!bar.value) return 0;
  const rect = bar.value.getBoundingClientRect();
  const track = rect.height - thumbHeight.value;
  if (track <= 0) return 0;
  return Math.min(1, Math.max(0, (clientY - rect.top - grabOffset) / track)) * scrollState.max;
}

function onThumbDown(e: MouseEvent) {
  if (!bar.value) return;
  dragging.value = true;
  grabOffset = e.clientY - bar.value.getBoundingClientRect().top - thumbOffset.value;
  document.documentElement.classList.add('is-sbar-drag');
  e.preventDefault();
}

function onTrackDown(e: MouseEvent) {
  grabOffset = thumbHeight.value / 2;
  scrollToTarget(clientYToScroll(e.clientY), { duration: 1 });
}

function onMouseMove(e: MouseEvent) {
  active.value = dragging.value || window.innerWidth - e.clientX < 40;
  if (dragging.value) {
    scrollToTarget(clientYToScroll(e.clientY), { immediate: true });
  }
}

function onMouseUp() {
  dragging.value = false;
  document.documentElement.classList.remove('is-sbar-drag');
}

function measure() {
  barHeight.value = bar.value ? bar.value.clientHeight : window.innerHeight;
}

onMounted(() => {
  if (isCoarsePointer) return;
  measure();
  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('mouseup', onMouseUp);
  window.addEventListener('resize', measure);
});

onUnmounted(() => {
  if (isCoarsePointer) return;
  window.removeEventListener('mousemove', onMouseMove);
  window.removeEventListener('mouseup', onMouseUp);
  window.removeEventListener('resize', measure);
});
</script>
