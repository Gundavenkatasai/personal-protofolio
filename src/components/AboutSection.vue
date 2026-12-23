<template>
  <div ref="root">
    <section class="stats">
      <div v-for="(count, idx) in STATS_COUNTS" :key="idx" class="stat">
        <span class="stat-num" :data-count="count">0</span><span class="stat-plus">+</span>
        <p>{{ statLabels[idx] }}</p>
      </div>
    </section>

    <section class="about" id="about">
      <p class="label"><i class="fa-solid fa-user"></i> {{ $t('about.label') }}</p>
      <p :key="locale" ref="leadEl" class="about-lead">
        {{ $t('about.lead1') }} <em>{{ $t('about.leadEm') }}</em> {{ $t('about.lead2') }}
      </p>

      <div class="about-grid">
        <p>{{ $t('about.p1') }}</p>
        <p>{{ $t('about.p2') }}</p>
        <div class="about-btns">
          <a class="btn btn-accent magnetic" href="#contact" @click.prevent="scrollToTarget('#contact')">
            {{ $t('about.hire') }} <i class="fa-solid fa-arrow-right"></i>
          </a>
          <a
            class="btn btn-ghost magnetic"
            :href="CONTACT_INFO.cvUrl"
            target="_blank"
            rel="noopener"
            download="Gunda_Venkata_Sai_CV.pdf"
          >
            <i class="fa-solid fa-download"></i> {{ $t('about.cv') }}
          </a>
          <a
            class="btn btn-ghost magnetic"
            :href="SOCIALS[0].url"
            target="_blank"
            rel="noopener"
          >
            <i class="fa-brands fa-github"></i> {{ $t('about.github') }}
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { CONTACT_INFO, SOCIALS, STATS_COUNTS } from '../data/profile';
import { registerSplit, scrollToTarget } from '../composables/useLenis';

const { locale, tm } = useI18n();
const statLabels = computed(() => tm('stats') as string[]);

const root = ref<HTMLElement | null>(null);
const leadEl = ref<HTMLElement | null>(null);
let ctx: gsap.Context | undefined;

function init() {
  if (!root.value || !leadEl.value) return;
  ctx = gsap.context(() => {
    root.value?.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
      const target = Number(el.dataset.count || 0);
      const state = { v: 0 };
      gsap.to(state, {
        v: target,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 95%' },
        onUpdate: () => {
          el.textContent = String(Math.round(state.v));
        },
      });
    });

    if (leadEl.value) {
      const split = new SplitText(leadEl.value, { type: 'words', wordsClass: 'word' });
      registerSplit(split);
      gsap.fromTo(
        split.words,
        { opacity: 0.42 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: leadEl.value,
            start: 'top 92%',
            end: 'top 40%',
            scrub: true,
          },
        }
      );
    }

    gsap.from('.about-grid > *', {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.about-grid', start: 'top 85%' },
    });
  }, root.value);
}

onUnmounted(() => {
  ctx?.revert();
});

defineExpose({ init });
</script>
