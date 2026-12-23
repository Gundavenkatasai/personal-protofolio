<template>
  <section ref="root" class="skills" id="skills">
    <div class="section-head">
      <p class="label"><i class="fa-solid fa-code"></i> {{ $t('skills.label') }}</p>
      <h2 :key="locale" class="h-big split">{{ $t('skills.title') }}</h2>
    </div>

    <div
      v-for="(row, rIdx) in SKILL_ROWS"
      :key="rIdx"
      :class="['marquee', `marquee-${rIdx + 1}`]"
    >
      <div class="marquee-track" :ref="(el) => setTrackRef(el as HTMLElement | null, rIdx)">
        <span v-for="(skill, sIdx) in [...row, ...row]" :key="sIdx" class="marquee-item">
          <TechIcon :name="skill" />
          {{ SKILL_LABELS[skill] }}
        </span>
      </div>
    </div>

    <div class="skills-cards">
      <div v-for="(svc, idx) in services" :key="svc.title" class="scard">
        <i :class="SERVICE_ICONS[idx]"></i>
        <h3>{{ svc.title }}</h3>
        <p>{{ svc.text }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import gsap from 'gsap';
import TechIcon from './TechIcon.vue';
import { SERVICE_ICONS, SKILL_LABELS, SKILL_ROWS } from '../data/profile';
import { animateSplitHeading } from '../composables/useLenis';

const { locale, tm } = useI18n();
const services = computed(() => tm('skills.services') as { title: string; text: string }[]);

const root = ref<HTMLElement | null>(null);
const tracks: HTMLElement[] = [];
let ctx: gsap.Context | undefined;

function setTrackRef(el: HTMLElement | null, idx: number) {
  if (el) tracks[idx] = el;
}

function init() {
  if (!root.value) return;
  ctx = gsap.context(() => {
    tracks.forEach((track, idx) => {
      const rev = idx % 2 === 1;
      gsap.fromTo(
        track,
        { xPercent: rev ? -50 : 0 },
        { xPercent: rev ? 0 : -50, duration: 35, ease: 'none', repeat: -1 }
      );
    });

    animateSplitHeading(root.value?.querySelector('.split') as HTMLElement | null);

    gsap.from('.scard', {
      y: 36,
      opacity: 0,
      duration: 0.55,
      stagger: 0.06,
      ease: 'expo.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: '.skills-cards', start: 'top 95%' },
    });
  }, root.value);
}

onUnmounted(() => {
  ctx?.revert();
});

defineExpose({ init });
</script>
