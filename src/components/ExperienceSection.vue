<template>
  <section ref="root" class="experience" id="experience">
    <div class="section-head">
      <p class="label"><i class="fa-solid fa-briefcase"></i> {{ $t('experience.label') }}</p>
      <h2 :key="locale" class="h-big split">{{ $t('experience.title') }}</h2>
    </div>

    <ol class="xp">
      <li v-for="(item, idx) in TIMELINE" :key="idx" class="xp-row">
        <div class="xp-date">
          <i class="fa-regular fa-calendar"></i> {{ pickLocalized(item.date) }}
        </div>
        <div class="xp-main">
          <h3>{{ pickLocalized(item.role) }}</h3>
          <p class="xp-co">
            <i :class="item.edu ? 'fa-solid fa-graduation-cap' : 'fa-solid fa-building'"></i>
            <span>{{ item.co }}</span>
            <span class="xp-meta">{{ pickLocalized(item.meta) }}</span>
          </p>
        </div>
        <div class="xp-side">
          <p class="xp-desc">{{ pickLocalized(item.text) }}</p>
          <div v-if="item.tags.length" class="xp-tags">
            <span v-for="tag in item.tags" :key="tag">{{ tag }}</span>
          </div>
        </div>
      </li>
    </ol>
  </section>
</template>

<script setup lang="ts">
import { onUnmounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import gsap from 'gsap';
import { TIMELINE } from '../data/profile';
import { pickLocalized } from '../data/i18n';
import { animateSplitHeading } from '../composables/useLenis';

const { locale } = useI18n();
const root = ref<HTMLElement | null>(null);
let ctx: gsap.Context | undefined;

function init() {
  if (!root.value) return;
  ctx = gsap.context(() => {
    animateSplitHeading(root.value?.querySelector('.split') as HTMLElement | null);
    gsap.utils.toArray<HTMLElement>('.xp-row').forEach((row) => {
      gsap.from(row.children, {
        y: 22,
        opacity: 0,
        duration: 0.5,
        stagger: 0.04,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: row, start: 'top 96%' },
      });
    });
  }, root.value);
}

onUnmounted(() => {
  ctx?.revert();
});

defineExpose({ init });
</script>
