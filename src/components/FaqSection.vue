<template>
  <section ref="root" class="faq" id="faq">
    <div class="faq-head">
      <p class="label"><i class="fa-solid fa-circle-question"></i> {{ $t('faq.label') }}</p>
      <h2 :key="locale" class="h-big split">{{ $t('faq.title') }}</h2>
    </div>

    <div class="faq-list">
      <details
        v-for="(item, idx) in items"
        :key="idx"
        class="faq-item"
        :open="idx === 0"
        @click="onToggle"
      >
        <summary>
          <span class="faq-num">{{ String(idx + 1).padStart(2, '0') }}</span>
          <h3>{{ item.q }}</h3>
          <i class="fa-solid fa-plus faq-icon"></i>
        </summary>
        <div class="faq-answer">
          <p>{{ item.a }}</p>
        </div>
      </details>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FAQS } from '../data/profile';
import { animateSplitHeading } from '../composables/useLenis';

const { locale } = useI18n();
const items = computed(() => FAQS[locale.value === 'te' ? 'te' : 'en']);

const root = ref<HTMLElement | null>(null);
let ctx: gsap.Context | undefined;
let animating = false;

function onToggle(e: MouseEvent) {
  const target = e.target as HTMLElement | null;
  if (!target?.closest('summary')) return;
  e.preventDefault();
  if (animating) return;

  const details = e.currentTarget as HTMLDetailsElement;
  const answer = details.querySelector('.faq-answer') as HTMLElement | null;
  if (!answer) return;

  animating = true;
  if (details.open) {
    gsap.to(answer, {
      height: 0,
      opacity: 0,
      duration: 0.45,
      ease: 'power3.inOut',
      onComplete: () => {
        details.open = false;
        gsap.set(answer, { clearProps: 'height,opacity' });
        animating = false;
        ScrollTrigger.refresh();
      },
    });
  } else {
    root.value?.querySelectorAll<HTMLDetailsElement>('.faq-item[open]').forEach((other) => {
      if (other === details) return;
      const otherAns = other.querySelector('.faq-answer') as HTMLElement | null;
      if (!otherAns) return;
      gsap.to(otherAns, {
        height: 0,
        opacity: 0,
        duration: 0.4,
        ease: 'power3.inOut',
        onComplete: () => {
          other.open = false;
          gsap.set(otherAns, { clearProps: 'height,opacity' });
        },
      });
    });

    details.open = true;
    gsap.fromTo(
      answer,
      { height: 0, opacity: 0 },
      {
        height: 'auto',
        opacity: 1,
        duration: 0.55,
        ease: 'power3.out',
        onComplete: () => {
          gsap.set(answer, { clearProps: 'height' });
          animating = false;
          ScrollTrigger.refresh();
        },
      }
    );
    if (answer.firstElementChild) {
      gsap.fromTo(answer.firstElementChild, { y: 14 }, { y: 0, duration: 0.6, ease: 'power3.out' });
    }
  }
}

function init() {
  if (!root.value) return;
  ctx = gsap.context(() => {
    animateSplitHeading(root.value?.querySelector('.split') as HTMLElement | null);
    gsap.from('.faq-item', {
      y: 60,
      opacity: 0,
      rotateX: -12,
      transformOrigin: '50% 0%',
      duration: 1,
      stagger: 0.08,
      ease: 'expo.out',
      scrollTrigger: { trigger: '.faq-list', start: 'top 85%' },
    });
  }, root.value);
}

onUnmounted(() => {
  ctx?.revert();
});

defineExpose({ init });
</script>
