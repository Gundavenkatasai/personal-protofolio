<template>
  <section ref="heroEl" class="hero">
    <div class="hero-stage">
      <div class="hero-bigname" aria-hidden="true">
        <span class="line l1">VENKATA</span>
        <span class="line l2">SAI</span>
      </div>

      <div class="tape tape-accent hero-tape-a" aria-hidden="true">
        <div ref="trackA" class="tape-track">
          <span v-for="(word, idx) in tapeA" :key="'a' + idx">
            {{ word }} <i class="fa-solid fa-star"></i>
          </span>
        </div>
      </div>

      <div class="tape tape-ink hero-tape-b" aria-hidden="true">
        <div ref="trackB" class="tape-track">
          <span v-for="(word, idx) in tapeB" :key="'b' + idx">
            {{ word }} <i class="fa-solid fa-asterisk"></i>
          </span>
        </div>
      </div>

      <canvas ref="canvasEl" class="hero-canvas"></canvas>

      <div class="hero-over" aria-hidden="true">
        <span class="ow w1"><span>CODE.</span></span>
        <span class="ow w2"><span>BUILD.</span></span>
        <span class="ow w3"><span>SHIP.</span></span>
      </div>

      <div class="hero-meta hero-meta-left">
        <p class="eyebrow">
          <i class="fa-solid fa-circle pulse"></i> {{ $t('hero.eyebrow') }}
        </p>
        <h1 class="hero-title">
          {{ $t('hero.title1') }}<br />
          {{ $t('hero.title2') }}
        </h1>
        <p class="hero-roles">
          {{ rolePrompt }}
          <span class="roles">
            <b
              v-for="(role, idx) in currentRoles"
              :key="idx"
              :ref="(el) => setRoleRef(el as HTMLElement | null, idx)"
            >
              {{ role }}
            </b>
          </span>
        </p>
      </div>

      <div class="hero-meta hero-meta-right">
        <p><i class="fa-solid fa-location-dot"></i> {{ $t('hero.location') }}</p>
        <div class="socials">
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

      <div class="hero-scroll">
        <span>{{ $t('hero.scroll') }}</span>
        <i class="fa-solid fa-arrow-down-long"></i>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_TAPES, SOCIALS } from '../data/profile';

const emit = defineEmits<{
  (e: 'progress', value: number): void;
  (e: 'loaded'): void;
}>();

const { locale, t, tm } = useI18n();
const currentRoles = computed(() => tm('hero.roles') as string[]);
const activeRoleIdx = ref(0);
const rolePrompt = computed(() => {
  if (locale.value === 'te') return t('hero.iam');
  const word = currentRoles.value[activeRoleIdx.value] || '';
  return /^[aeiou]/i.test(word) ? "I'm an" : "I'm a";
});

const tapeA = Array.from({ length: 8 }, () => HERO_TAPES.a).flat();
const tapeB = Array.from({ length: 6 }, () => HERO_TAPES.b).flat();

const heroEl = ref<HTMLElement | null>(null);
const canvasEl = ref<HTMLCanvasElement | null>(null);
const trackA = ref<HTMLElement | null>(null);
const trackB = ref<HTMLElement | null>(null);
const roleEls: HTMLElement[] = [];

function setRoleRef(el: HTMLElement | null, idx: number) {
  if (el) roleEls[idx] = el;
}

let ctx2d: CanvasRenderingContext2D | null = null;
let portraitImg: HTMLImageElement | null = null;
let frameImages: HTMLImageElement[] = [];
let hasFrameSequence = false;
const FRAME_COUNT = 121;
const frameState = { p: 0, mx: 0, my: 0 };

let roleTimer: number | undefined;
let gsapCtx: gsap.Context | undefined;
const tapeTweens: gsap.core.Tween[] = [];

const isMobile = () => window.matchMedia('(max-width: 860px)').matches;

function getNavHeight(): number {
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--nav-h');
  return parseFloat(raw) || 76;
}

function resizeCanvas() {
  const c = canvasEl.value;
  if (!c) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  c.width = c.clientWidth * dpr;
  c.height = c.clientHeight * dpr;
  drawStage();
}

function drawStage() {
  const c = canvasEl.value;
  if (!c || !ctx2d) return;

  const w = c.width;
  const h = c.height;
  const dpr = w / Math.max(1, c.clientWidth);
  const navPx = getNavHeight() * dpr;
  const mobile = c.clientWidth < 760;

  ctx2d.clearRect(0, 0, w, h);

  if (hasFrameSequence && frameImages.length) {
    const idx = Math.min(frameImages.length - 1, Math.max(0, Math.round(frameState.p * (frameImages.length - 1))));
    let img: HTMLImageElement | undefined = frameImages[idx];
    if (!img?.complete || !img.naturalWidth) {
      img = frameImages.find((f) => f?.complete && f.naturalWidth > 0);
    }
    if (!img?.complete || !img.naturalWidth) return;
    const ratio = img.naturalWidth / img.naturalHeight;
    const drawH = mobile ? Math.min(h * 0.72, w * 1.15) : Math.min(h - navPx - 36 * dpr, w * 0.50);
    const drawW = drawH * ratio;
    const panX = mobile ? 0 : frameState.mx * 10 * dpr;
    const dx = (w - drawW) / 2 + panX;
    const dy = h - drawH;
    ctx2d.drawImage(img, dx, dy, drawW, drawH);

    // Subtle soft bottom edge feather so torso blends naturally above stats border
    const fadeH = Math.max(24 * dpr, drawH * 0.065);
    const grad = ctx2d.createLinearGradient(0, h - fadeH, 0, h);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.85)');
    ctx2d.globalCompositeOperation = 'destination-out';
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, h - fadeH, w, fadeH);
    ctx2d.globalCompositeOperation = 'source-over';
    return;
  }

  const img = portraitImg;
  if (!img?.complete || !img.naturalWidth) return;

  const p = frameState.p;
  const ratio = img.naturalWidth / img.naturalHeight;
  const baseH = mobile ? h * 0.72 : h - navPx - 24 * dpr;
  const zoom = 1 + p * 0.16;
  const drawH = baseH * zoom;
  const drawW = drawH * ratio;

  const panX = frameState.mx * 18 * dpr + Math.sin(p * Math.PI) * 16 * dpr;
  const panY = frameState.my * 10 * dpr + p * 26 * dpr;
  const dx = (w - drawW) / 2 + panX;
  const dy = h - drawH + panY + 12 * dpr;

  // Subtle ambient rim glow behind portrait
  const cx = w / 2 + panX;
  const cy = h * 0.56 + panY;
  const glow = ctx2d.createRadialGradient(cx, cy, drawW * 0.08, cx, cy, drawW * 0.72);
  glow.addColorStop(0, `rgba(255, 45, 32, ${(0.22 + p * 0.16).toFixed(3)})`);
  glow.addColorStop(0.55, 'rgba(255, 45, 32, 0.06)');
  glow.addColorStop(1, 'rgba(255, 45, 32, 0)');
  ctx2d.fillStyle = glow;
  ctx2d.fillRect(0, 0, w, h);

  ctx2d.save();
  ctx2d.translate(w / 2, h);
  ctx2d.rotate(((p - 0.35) * 1.8 * Math.PI) / 180);
  ctx2d.translate(-w / 2, -h);
  ctx2d.drawImage(img, dx, dy, drawW, drawH);
  ctx2d.restore();

  // Soft bottom fade into ground
  const fadeH = h * 0.14;
  const grad = ctx2d.createLinearGradient(0, h - fadeH, 0, h);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx2d.globalCompositeOperation = 'destination-out';
  ctx2d.fillStyle = grad;
  ctx2d.fillRect(0, h - fadeH, w, fadeH);
  ctx2d.globalCompositeOperation = 'source-over';
}

async function preloadHeroAssets(): Promise<void> {
  // Check if optional 121-frame WebP sequence exists
  const probe = new Image();
  const hasSeq = await new Promise<boolean>((resolve) => {
    probe.onload = () => resolve(probe.naturalWidth > 0);
    probe.onerror = () => resolve(false);
    probe.src = '/frames/f_001.webp';
  });

  if (hasSeq) {
    hasFrameSequence = true;
    await new Promise<void>((resolve) => {
      let done = 0;
      for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new Image();
        img.decoding = 'async';
        img.onload = img.onerror = () => {
          done++;
          emit('progress', done / FRAME_COUNT);
          if (i === 0) drawStage();
          if (done === FRAME_COUNT) resolve();
        };
        img.src = `/frames/f_${String(i + 1).padStart(3, '0')}.webp`;
        frameImages[i] = img;
      }
    });
    return;
  }

  // Otherwise smoothly preload portrait + key showcase previews
  const assets = [
    '/frames/f_001.webp',
    '/projects/pizzacraft-home.webp',
    '/projects/lpulive.webp',
    '/projects/smartaudit.webp',
    '/projects/auraclinic-patient.webp',
    '/projects/questionmind.webp',
    '/projects/interviewai.webp',
  ];

  await new Promise<void>((resolve) => {
    let loaded = 0;
    assets.forEach((src, i) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = img.onerror = () => {
        loaded++;
        emit('progress', loaded / assets.length);
        if (i === 0) {
          portraitImg = img;
          drawStage();
        }
        if (loaded === assets.length) resolve();
      };
      img.src = src;
    });
  });
}

function intro() {
  const tl = gsap
    .timeline()
    .from('.hero-bigname .line', {
      yPercent: 110,
      opacity: 0,
      duration: 1.2,
      stagger: 0.1,
      ease: 'expo.out',
    })
    .from('.hero-canvas', { y: 120, opacity: 0, duration: 1.3, ease: 'expo.out' }, 0.1)
    .from('.hero .tape', { scaleX: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1 }, 0.25);

  if (!isMobile()) {
    tl.from('.hero-meta-left > *, .hero-meta-right > *', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.06,
      ease: 'power3.out',
    }, 0.45).from('.hero-scroll', { opacity: 0, duration: 0.6 }, 0.9);
  }
  return tl;
}

function setupScrollAnimations() {
  if (!heroEl.value) return;

  gsapCtx = gsap.context(() => {
    [trackA.value, trackB.value].forEach((el, idx) => {
      if (!el) return;
      const dir = idx ? 1 : -1;
      gsap.set(el, { xPercent: dir === 1 ? -50 : 0 });
      tapeTweens.push(
        gsap.to(el, {
          xPercent: dir === 1 ? 0 : -50,
          duration: 40,
          ease: 'none',
          repeat: -1,
        })
      );
    });

    ScrollTrigger.create({
      onUpdate: (self) => {
        const boost = Math.min(Math.abs(self.getVelocity()) / 300, 6);
        tapeTweens.forEach((tw) => gsap.to(tw, { timeScale: 1 + boost, duration: 0.2, overwrite: true }));
        gsap.delayedCall(0.25, () =>
          tapeTweens.forEach((tw) => gsap.to(tw, { timeScale: 1, duration: 0.8 }))
        );
      },
    });

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl.value,
        start: 'top top',
        end: '+=320%',
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
      },
    });

    tl.to(frameState, { p: 1, duration: 1, onUpdate: drawStage }, 0)
      .to('.hero-bigname .l1', { xPercent: -18, duration: 1 }, 0)
      .to('.hero-bigname .l2', { xPercent: 18, duration: 1 }, 0)
      .to('.hero-tape-a', { yPercent: -260, rotate: -11, duration: 1 }, 0)
      .to('.hero-tape-b', { yPercent: 160, rotate: 9, duration: 1 }, 0);

    if (isMobile()) {
      tl.to('.hero-meta-left, .hero-scroll', { autoAlpha: 0, y: 18, duration: 0.12 }, 0.12)
        .to('.hero-meta-left', { autoAlpha: 1, y: 0, duration: 0.12, ease: 'power2.out' }, 0.84);
    } else {
      tl.to('.hero-meta, .hero-scroll', { opacity: 0, y: -40, duration: 0.12 }, 0.02);
    }

    tl.fromTo(
      '.hero-over .ow > span',
      { yPercent: 55, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.14, stagger: 0.055, ease: 'power2.out' },
      0.42
    )
      .to(
        '.hero-over .ow > span',
        { yPercent: -55, opacity: 0, duration: 0.12, stagger: 0.04, ease: 'power2.in' },
        0.72
      )
      .to('.hero-bigname', { scale: 1.15, opacity: 0.08, duration: 0.2 }, 0.8);
  }, heroEl.value);
}

function startRoleCycle() {
  if (!roleEls.length) return;
  gsap.set(roleEls, { yPercent: 110 });
  gsap.set(roleEls[0], { yPercent: 0 });
  let idx = 0;
  roleTimer = window.setInterval(() => {
    const prev = roleEls[idx];
    idx = (idx + 1) % roleEls.length;
    activeRoleIdx.value = idx;
    const next = roleEls[idx];
    if (prev && next) {
      gsap.to(prev, { yPercent: -110, duration: 0.6, ease: 'power3.inOut' });
      gsap.fromTo(next, { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: 'power3.inOut' });
    }
  }, 1800);
}

const onPointerMove = (e: MouseEvent) => {
  gsap.to(frameState, {
    mx: e.clientX / window.innerWidth - 0.5,
    my: e.clientY / window.innerHeight - 0.5,
    duration: 0.5,
    ease: 'power2.out',
    onUpdate: drawStage,
  });
};

onMounted(async () => {
  if (canvasEl.value) {
    ctx2d = canvasEl.value.getContext('2d');
  }
  gsap.set('.hero-over .ow > span', { yPercent: 55, opacity: 0 });
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('mousemove', onPointerMove);
  startRoleCycle();
  await preloadHeroAssets();
  resizeCanvas();
  setupScrollAnimations();
  emit('loaded');
});

onUnmounted(() => {
  window.removeEventListener('resize', resizeCanvas);
  window.removeEventListener('mousemove', onPointerMove);
  if (roleTimer) clearInterval(roleTimer);
  gsapCtx?.revert();
});

defineExpose({ intro });
</script>
