<template>
  <header :class="['top-bar', { 'is-scrolled': isScrolled }]">
    <a href="#top" class="top-bar-logo" @click.prevent="go('#top')">VENKAT<span>.</span></a>

    <nav class="my-nav">
      <a
        v-for="item in navItems"
        :key="item.href"
        :href="item.href"
        :class="{ 'is-active': activeHash === item.href }"
        @click.prevent="go(item.href)"
      >
        {{ $t('nav.' + item.key) }}
      </a>
    </nav>

    <div class="top-bar-right">
      <div class="lang" role="group" :aria-label="$t('nav.language')">
        <i class="fa-solid fa-globe lang-globe"></i>
        <button
          v-for="loc in SUPPORTED_LOCALES"
          :key="loc"
          type="button"
          :class="['lang-opt', { 'is-active': locale === loc }]"
          @click="switchLang(loc)"
        >
          {{ loc.toUpperCase() }}
        </button>
        <span
          class="lang-pill"
          :style="{ transform: `translateX(${SUPPORTED_LOCALES.indexOf(locale as Locale) * 100}%)` }"
        ></span>
      </div>

      <button
        type="button"
        class="theme-toggle"
        :aria-label="$t('nav.theme')"
        @click="toggleTheme()"
      >
        <i class="fa-solid fa-sun"></i>
        <i class="fa-solid fa-moon"></i>
        <span class="theme-toggle-knob"></span>
      </button>

      <a href="#contact" class="btn btn-accent top-bar-cta" @click.prevent="go('#contact')">
        {{ $t('nav.hire') }} <i class="fa-solid fa-arrow-right"></i>
      </a>

      <button
        type="button"
        class="menu-btn"
        :aria-label="$t('nav.menu')"
        :aria-expanded="menuOpen"
        aria-controls="site-menu"
        @click="toggleMenu(!menuOpen)"
      >
        <span></span>
        <span></span>
      </button>
    </div>
  </header>

  <div ref="menuEl" class="site-menu" id="site-menu" :aria-hidden="!menuOpen">
    <div class="menu-ink menu-ink-red"></div>
    <div class="menu-ink menu-ink-dark"></div>
    <div class="menu-inner">
      <p class="menu-bg-word" aria-hidden="true">Menu</p>
      <div>
        <p class="menu-kicker">● {{ $t('nav.menu') }}</p>
        <nav class="menu-links">
          <a
            v-for="(item, idx) in drawerItems"
            :key="item.key"
            :href="item.href"
            :class="['menu-link', { 'is-active': activeHash === item.href }]"
            @click.prevent="drawerGo(item.href)"
          >
            <span class="menu-num">{{ String(idx + 1).padStart(2, '0') }}</span>
            <span class="menu-mask">
              <span class="menu-text">{{ $t('nav.' + item.key) }}</span>
            </span>
          </a>
        </nav>
      </div>

      <div class="menu-foot">
        <div class="menu-row">
          <div class="menu-langs">
            <button
              v-for="loc in SUPPORTED_LOCALES"
              :key="loc"
              type="button"
              :class="{ 'is-active': locale === loc }"
              @click="switchLang(loc)"
            >
              {{ loc.toUpperCase() }}
            </button>
          </div>
          <div class="menu-social">
            <a
              v-for="s in SOCIALS"
              :key="s.label"
              :href="s.url"
              target="_blank"
              rel="noopener"
              :aria-label="s.label"
            >
              <i :class="s.icon"></i>
            </a>
          </div>
        </div>

        <a href="#contact" class="menu-hire" @click.prevent="drawerGo('#contact')">
          {{ $t('nav.hire') }}
          <span><i class="fa-solid fa-arrow-right"></i></span>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import gsap from 'gsap';
import { SOCIALS } from '../data/profile';
import { setLocale, SUPPORTED_LOCALES, type Locale } from '../data/i18n';
import { getLenis, scrollState, scrollToTarget } from '../composables/useLenis';
import { toggleTheme } from '../composables/useTheme';

const { locale } = useI18n();

const navItems = [
  { href: '#about', key: 'about' },
  { href: '#skills', key: 'skills' },
  { href: '#experience', key: 'experience' },
  { href: '#work', key: 'work' },
  { href: '#blog', key: 'blog' },
  { href: '#contact', key: 'contact' },
];

const drawerItems = [
  { href: '#about', key: 'about' },
  { href: '#skills', key: 'skills' },
  { href: '#experience', key: 'experience' },
  { href: '#work', key: 'work' },
  { href: '#faq', key: 'faq' },
  { href: '#blog', key: 'blog' },
  { href: '#contact', key: 'contact' },
];

const menuEl = ref<HTMLElement | null>(null);
const menuOpen = ref(false);
const activeHash = ref('');
const isScrolled = computed(() => scrollState.y > 40);

let menuTl: gsap.core.Timeline | null = null;
let io: IntersectionObserver | null = null;

function go(target: string) {
  scrollToTarget(target === '#top' ? 0 : target);
}

function switchLang(loc: Locale) {
  setLocale(loc);
}

function toggleMenu(open: boolean) {
  if (open === menuOpen.value || !menuTl) return;
  menuOpen.value = open;
  document.documentElement.classList.toggle('menu-open', open);
  if (open) {
    menuTl.timeScale(1).play();
    getLenis()?.stop();
  } else {
    menuTl.timeScale(1.7).reverse();
    getLenis()?.start();
  }
}

function drawerGo(target: string) {
  toggleMenu(false);
  window.setTimeout(() => go(target), 450);
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && menuOpen.value) toggleMenu(false);
};

const onResize = () => {
  if (menuOpen.value && window.innerWidth > 960) toggleMenu(false);
};

onMounted(() => {
  if (menuEl.value) {
    const red = menuEl.value.querySelector('.menu-ink-red');
    const dark = menuEl.value.querySelector('.menu-ink-dark');
    const bgWord = menuEl.value.querySelector('.menu-bg-word');
    const texts = menuEl.value.querySelectorAll('.menu-text');
    const nums = menuEl.value.querySelectorAll('.menu-num');
    const foot = menuEl.value.querySelectorAll('.menu-kicker, .menu-foot > *');

    const closedPoly = 'polygon(130% 0%, 130% 0%, 100% 100%, 100% 100%)';
    const openPoly = 'polygon(0% 0%, 130% 0%, 100% 100%, -30% 100%)';

    menuTl = gsap.timeline({
      paused: true,
      onReverseComplete: () => {
        if (menuEl.value) gsap.set(menuEl.value, { visibility: 'hidden', pointerEvents: 'none' });
      },
    });

    menuTl
      .set(menuEl.value, { visibility: 'visible', pointerEvents: 'auto' })
      .fromTo(red, { clipPath: closedPoly }, { clipPath: openPoly, duration: 0.48, ease: 'expo.inOut' }, 0)
      .fromTo(dark, { clipPath: closedPoly }, { clipPath: openPoly, duration: 0.48, ease: 'expo.inOut' }, 0.08)
      .fromTo(bgWord, { scale: 1.5, rotate: -6, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 0.7, ease: 'expo.out' }, 0.2)
      .fromTo(texts, { yPercent: 110, rotate: 4 }, { yPercent: 0, rotate: 0, duration: 0.5, stagger: 0.035, ease: 'expo.out' }, 0.22)
      .fromTo(nums, { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.35, stagger: 0.035, ease: 'power3.out' }, 0.26)
      .fromTo(foot, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.04, ease: 'expo.out' }, 0.32);
  }

  io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        if (entry.target.classList.contains('hero')) {
          activeHash.value = '';
        } else if (entry.target.id === 'faq') {
          activeHash.value = '#blog';
        } else if (entry.target.id) {
          activeHash.value = `#${entry.target.id}`;
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );

  const heroTarget = document.querySelector('.hero');
  if (heroTarget) io.observe(heroTarget);

  const faqTarget = document.querySelector('#faq');
  if (faqTarget) io.observe(faqTarget);

  navItems.forEach((item) => {
    const target = document.querySelector(item.href);
    if (target) io?.observe(target);
  });

  watch(
    () => scrollState.y,
    (y) => {
      if (y < 240) activeHash.value = '';
    }
  );

  document.addEventListener('keydown', onKeydown);
  window.addEventListener('resize', onResize);
});

onUnmounted(() => {
  io?.disconnect();
  document.removeEventListener('keydown', onKeydown);
  window.removeEventListener('resize', onResize);
});
</script>
