<template>
  <section v-if="articles.length" ref="root" class="notes" id="blog">
    <div class="notes-band" aria-hidden="true">
      <div class="notes-row notes-row-a">
        <span v-for="n in 4" :key="'a' + n">{{ $t('blog.title') }} <i>✳</i></span>
      </div>
      <div class="notes-row notes-row-b">
        <span v-for="n in 4" :key="'b' + n">{{ $t('blog.title') }} <i>✳</i></span>
      </div>
    </div>

    <div class="notes-head">
      <p class="label"><i class="fa-solid fa-pen-nib"></i> {{ $t('blog.label') }}</p>
      <h2 class="notes-title">{{ $t('blog.title') }}<span>.</span></h2>
      <a
        href="https://github.com/Gundavenkatasai?tab=repositories"
        target="_blank"
        rel="noopener"
        class="btn btn-ghost notes-all"
      >
        {{ $t('blog.all') }} <i class="fa-solid fa-arrow-right"></i>
      </a>
    </div>

    <div class="notes-grid">
      <button
        v-for="(article, idx) in articles"
        :key="article.slug"
        type="button"
        :class="['note-card', { 'is-big': idx === 0 }]"
        :data-cursor="$t('blog.cursor')"
        @mousemove="onCardMove"
        @mouseleave="onCardLeave"
        @click="openNoteModal(article, $event)"
      >
        <span class="note-img">
          <img :src="article.cover" :alt="article.title" width="1200" height="840" decoding="async" />
        </span>

        <span class="note-body">
          <span class="note-meta">
            <span v-if="article.tags[0]" class="note-tag">{{ article.tags[0] }}</span>
            {{ formatDate(article.date) }} · {{ article.minutes }} {{ $t('blog.min') }}
          </span>
          <span class="note-h">{{ article.title }}</span>
          <span v-if="idx === 0" class="note-text">{{ article.description }}</span>
          <span class="note-go">
            {{ $t('blog.read') }}
            <span class="note-arrow"><i class="fa-solid fa-arrow-right"></i></span>
          </span>
        </span>
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import gsap from 'gsap';
import { NOTES } from '../data/profile';
import { isCoarsePointer } from '../composables/useLenis';
import { openNoteModal } from '../composables/useModal';

const { locale } = useI18n();
const articles = computed(() => NOTES[locale.value === 'te' ? 'te' : 'en']);

const root = ref<HTMLElement | null>(null);
let ctx: gsap.Context | undefined;

function formatDate(dateStr: string): string {
  return new Date(`${dateStr}T12:00:00Z`).toLocaleDateString(
    locale.value === 'te' ? 'te-IN' : 'en-GB',
    { day: 'numeric', month: 'short', year: 'numeric' }
  );
}

function onCardMove(e: MouseEvent) {
  if (isCoarsePointer) return;
  const card = e.currentTarget as HTMLElement;
  const rect = card.getBoundingClientRect();
  const rx = (e.clientX - rect.left) / rect.width - 0.5;
  const ry = (e.clientY - rect.top) / rect.height - 0.5;
  gsap.to(card, { rotateY: rx * 8, rotateX: -ry * 8, duration: 0.5, ease: 'power3.out' });
  const img = card.querySelector('.note-img img');
  if (img) gsap.to(img, { x: -rx * 18, y: -ry * 18, duration: 0.6, ease: 'power3.out' });
}

function onCardLeave(e: MouseEvent) {
  const card = e.currentTarget as HTMLElement;
  gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.9, ease: 'elastic.out(1, 0.5)' });
  const img = card.querySelector('.note-img img');
  if (img) gsap.to(img, { x: 0, y: 0, duration: 0.9, ease: 'power3.out' });
}

function init() {
  if (!root.value) return;
  ctx = gsap.context(() => {
    const scrub = { trigger: root.value, start: 'top bottom', end: 'bottom top', scrub: 0.6 };
    gsap.fromTo('.notes-row-a', { xPercent: 0 }, { xPercent: -25, ease: 'none', scrollTrigger: scrub });
    gsap.fromTo('.notes-row-b', { xPercent: -25 }, { xPercent: 0, ease: 'none', scrollTrigger: scrub });

    gsap.from('.notes-title', {
      yPercent: 60,
      opacity: 0,
      duration: 1.1,
      ease: 'expo.out',
      scrollTrigger: { trigger: '.notes-head', start: 'top 85%' },
    });
    gsap.from('.notes-head .label, .notes-all', {
      y: 30,
      opacity: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: 'expo.out',
      scrollTrigger: { trigger: '.notes-head', start: 'top 85%' },
    });

    gsap.utils.toArray<HTMLElement>('.note-card').forEach((card, idx) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 88%' } });
      tl.from(card, {
        y: 120,
        rotate: idx % 2 ? 4 : -4,
        opacity: 0,
        duration: 1.1,
        delay: idx * 0.08,
        ease: 'expo.out',
      });
      const imgWrap = card.querySelector('.note-img');
      const img = card.querySelector('.note-img img');
      const bodyKids = card.querySelectorAll('.note-body > *');
      if (imgWrap) {
        tl.from(imgWrap, { clipPath: 'inset(100% 0% 0% 0% round 20px)', duration: 0.75, ease: 'expo.inOut' }, '-=0.9');
      }
      if (img) {
        tl.from(img, { scale: 1.08, duration: 0.85, ease: 'power3.out' }, '<');
      }
      if (bodyKids.length) {
        tl.from(bodyKids, { y: 24, opacity: 0, duration: 0.7, stagger: 0.06, ease: 'power3.out' }, '-=0.8');
      }
    });
  }, root.value);
}

onUnmounted(() => {
  ctx?.revert();
});

defineExpose({ init });
</script>
