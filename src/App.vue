<template>
  <AppLoader ref="loaderRef" :progress="loadProgress" />
  <CustomCursor />
  <CustomScrollbar />
  <SiteNav />

  <main id="top">
    <HeroSequence
      ref="heroRef"
      @progress="loadProgress = $event"
      @loaded="onHeroLoaded"
    />
    <AboutSection ref="aboutRef" />
    <SkillsSection ref="skillsRef" />
    <ExperienceSection ref="expRef" />
    <WorkGallery3D ref="workRef" />
    <FaqSection ref="faqRef" />
    <BlogTeaser ref="blogRef" />
    <ContactSection ref="contactRef" />
  </main>

  <PhysicsFooter ref="footerRef" />
  <ProjectModal />
  <NoteModal />
  <ToastStack />
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initLenis, isCoarsePointer } from './composables/useLenis';
import AppLoader from './components/AppLoader.vue';
import CustomCursor from './components/CustomCursor.vue';
import CustomScrollbar from './components/CustomScrollbar.vue';
import SiteNav from './components/SiteNav.vue';
import HeroSequence from './components/HeroSequence.vue';
import AboutSection from './components/AboutSection.vue';
import SkillsSection from './components/SkillsSection.vue';
import ExperienceSection from './components/ExperienceSection.vue';
import WorkGallery3D from './components/WorkGallery3D.vue';
import FaqSection from './components/FaqSection.vue';
import BlogTeaser from './components/BlogTeaser.vue';
import ContactSection from './components/ContactSection.vue';
import PhysicsFooter from './components/PhysicsFooter.vue';
import ProjectModal from './components/ProjectModal.vue';
import NoteModal from './components/NoteModal.vue';
import ToastStack from './components/ToastStack.vue';

const loadProgress = ref(0);
const loaderRef = ref<InstanceType<typeof AppLoader> | null>(null);
const heroRef = ref<InstanceType<typeof HeroSequence> | null>(null);
const aboutRef = ref<InstanceType<typeof AboutSection> | null>(null);
const skillsRef = ref<InstanceType<typeof SkillsSection> | null>(null);
const expRef = ref<InstanceType<typeof ExperienceSection> | null>(null);
const workRef = ref<InstanceType<typeof WorkGallery3D> | null>(null);
const faqRef = ref<InstanceType<typeof FaqSection> | null>(null);
const blogRef = ref<InstanceType<typeof BlogTeaser> | null>(null);
const contactRef = ref<InstanceType<typeof ContactSection> | null>(null);
const footerRef = ref<InstanceType<typeof PhysicsFooter> | null>(null);

let lenis: ReturnType<typeof initLenis> = null;

onMounted(() => {
  lenis = initLenis();
  lenis?.stop();
  window.scrollTo(0, 0);
});

function setupMagnetics() {
  if (isCoarsePointer) return;
  document.querySelectorAll<HTMLElement>('.btn, .socials a, .theme-toggle').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      gsap.to(btn, {
        x: (e.clientX - rect.left - rect.width / 2) * 0.3,
        y: (e.clientY - rect.top - rect.height / 2) * 0.3,
        duration: 0.4,
        ease: 'power3.out',
      });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
    });
  });
}

async function onHeroLoaded() {
  try {
    await document.fonts.ready;
  } catch {
    // ignore
  }

  [aboutRef, skillsRef, expRef, workRef, faqRef, blogRef, contactRef, footerRef].forEach((r) => {
    r.value?.init();
  });

  ScrollTrigger.refresh();
  setupMagnetics();

  const tl = gsap.timeline({ delay: 0.25 });
  if (loaderRef.value) tl.add(loaderRef.value.leave());
  tl.add(() => {
    lenis?.start();
  }, '-=0.55');
  if (heroRef.value) tl.add(heroRef.value.intro(), '-=0.45');
  tl.from(
    '.top-bar > *',
    { y: -30, opacity: 0, duration: 0.7, stagger: 0.06, ease: 'power3.out' },
    '<0.1'
  );
}
</script>
