<template>
  <section ref="root" class="contact" id="contact">
    <div class="tape tape-accent contact-tape" aria-hidden="true">
      <div ref="track" class="tape-track">
        <span v-for="(word, idx) in tapeItems" :key="idx">
          {{ word }} <i class="fa-solid fa-arrow-right"></i>
        </span>
      </div>
    </div>

    <p class="label"><i class="fa-solid fa-paper-plane"></i> {{ $t('contact.label') }}</p>
    <h2 :key="locale" class="contact-big split">
      {{ $t('contact.title1') }}<br />
      {{ $t('contact.title2') }} <span class="accent">{{ $t('contact.title3') }}</span>
    </h2>

    <div class="contact-grid">
      <ul class="contact-list">
        <li>
          <i class="fa-solid fa-envelope"></i>
          <a :href="'mailto:' + CONTACT_INFO.email">{{ CONTACT_INFO.email }}</a>
          <button type="button" class="contact-copy" @click="copyEmail">
            <i :class="copiedEmail ? 'fa-solid fa-check' : 'fa-regular fa-copy'" style="width:auto;height:auto;background:none;color:inherit"></i>
            {{ copiedEmail ? $t('contact.copied') : $t('contact.copy') }}
          </button>
        </li>
        <li>
          <i class="fa-brands fa-whatsapp"></i>
          <a :href="CONTACT_INFO.whatsappUrl" target="_blank" rel="noopener">{{ CONTACT_INFO.phone }}</a>
        </li>
        <li>
          <i class="fa-solid fa-location-dot"></i>
          <span>{{ $t('contact.location') }}</span>
        </li>
        <li>
          <i class="fa-solid fa-graduation-cap"></i>
          <span>{{ $t('contact.workAuth') }}</span>
        </li>
        <li>
          <i class="fa-brands fa-linkedin-in"></i>
          <a :href="SOCIALS[1].url" target="_blank" rel="noopener">{{ $t('contact.linkedin') }}</a>
        </li>
        <li>
          <i class="fa-brands fa-github"></i>
          <a :href="SOCIALS[0].url" target="_blank" rel="noopener">{{ $t('contact.github') }}</a>
        </li>
        <li>
          <i class="fa-solid fa-code"></i>
          <a :href="SOCIALS[2].url" target="_blank" rel="noopener">{{ $t('contact.leetcode') }}</a>
        </li>
      </ul>

      <form class="form" novalidate @submit.prevent="handleSubmit">
        <input
          v-model="form.botField"
          class="form-hp"
          type="text"
          name="hp_trap"
          tabindex="-1"
          autocomplete="new-password"
          readonly
          aria-hidden="true"
          @focus="($event.target as HTMLInputElement).removeAttribute('readonly')"
        />

        <div :class="['field', fieldState('name')]">
          <label for="f-name">{{ $t('contact.form.name') }} <b>*</b></label>
          <div class="field-box">
            <i class="fa-solid fa-user"></i>
            <input
              id="f-name"
              v-model.trim="form.name"
              type="text"
              :placeholder="$t('contact.form.namePh')"
              @blur="touch('name')"
              @input="recheck('name')"
            />
          </div>
          <p v-if="hasError('name')" class="field-err">
            <i class="fa-solid fa-circle-exclamation"></i> {{ errors.name }}
          </p>
        </div>

        <div :class="['field', fieldState('email')]">
          <label for="f-email">{{ $t('contact.form.email') }} <b>*</b></label>
          <div class="field-box">
            <i class="fa-solid fa-at"></i>
            <input
              id="f-email"
              v-model.trim="form.email"
              type="email"
              :placeholder="$t('contact.form.emailPh')"
              @blur="touch('email')"
              @input="recheck('email')"
            />
          </div>
          <p v-if="hasError('email')" class="field-err">
            <i class="fa-solid fa-circle-exclamation"></i> {{ errors.email }}
          </p>
        </div>

        <div :class="['field', fieldState('phone')]">
          <label for="f-phone">
            {{ $t('contact.form.phone') }} <span>{{ $t('contact.form.optional') }}</span>
          </label>
          <div class="field-box">
            <i class="fa-solid fa-phone"></i>
            <input
              id="f-phone"
              v-model.trim="form.phone"
              type="tel"
              :placeholder="$t('contact.form.phonePh')"
              @blur="touch('phone')"
              @input="recheck('phone')"
            />
          </div>
          <p v-if="hasError('phone')" class="field-err">
            <i class="fa-solid fa-circle-exclamation"></i> {{ errors.phone }}
          </p>
        </div>

        <div :class="['field', fieldState('message')]">
          <label for="f-msg">{{ $t('contact.form.message') }} <b>*</b></label>
          <div class="field-box field-box-area">
            <i class="fa-solid fa-message"></i>
            <textarea
              id="f-msg"
              v-model="form.message"
              rows="4"
              maxlength="1500"
              :placeholder="$t('contact.form.messagePh')"
              @blur="touch('message')"
              @input="recheck('message')"
            ></textarea>
          </div>
          <div class="field-foot">
            <p v-if="hasError('message')" class="field-err">
              <i class="fa-solid fa-circle-exclamation"></i> {{ errors.message }}
            </p>
            <span class="field-count">{{ form.message.length }}/1500</span>
          </div>
        </div>

        <button
          ref="sendBtnEl"
          type="submit"
          :class="['send-btn', `is-${status}`]"
          :disabled="status === 'sending'"
          :aria-busy="status === 'sending'"
        >
          <span class="send-btn-shine" aria-hidden="true"></span>
          <span class="send-btn-label">
            <template v-if="status === 'sending'">
              <i class="fa-solid fa-spinner fa-spin"></i> {{ $t('contact.form.sending') }}
            </template>
            <template v-else-if="status === 'sent'">
              {{ $t('contact.form.sent') }}
            </template>
            <template v-else>
              {{ $t('contact.form.send') }}
            </template>
          </span>
          <span class="send-btn-icon" aria-hidden="true">
            <i ref="planeEl" :class="status === 'sent' ? 'fa-solid fa-check' : 'fa-solid fa-paper-plane'"></i>
          </span>
        </button>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onUnmounted, reactive, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import gsap from 'gsap';
import emailjs from '@emailjs/browser';
import { CONTACT_INFO, SOCIALS } from '../data/profile';
import { animateSplitHeading } from '../composables/useLenis';
import { showToast } from '../composables/useToast';

const { locale, t, tm } = useI18n();
const tapeItems = computed(() => Array.from({ length: 6 }, () => tm('contact.tape') as string[]).flat());

const root = ref<HTMLElement | null>(null);
const track = ref<HTMLElement | null>(null);
const sendBtnEl = ref<HTMLButtonElement | null>(null);
const planeEl = ref<HTMLElement | null>(null);

type FieldKey = 'name' | 'email' | 'phone' | 'message';
const status = ref<'idle' | 'sending' | 'sent' | 'error'>('idle');
const copiedEmail = ref(false);
const mountedAt = Date.now();

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(CONTACT_INFO.email);
    copiedEmail.value = true;
    showToast('success', t('contact.toast.copyTitle'), CONTACT_INFO.email);
    window.setTimeout(() => {
      copiedEmail.value = false;
    }, 2200);
  } catch {
    showToast('info', t('contact.toast.copyTitle'), CONTACT_INFO.email);
  }
}

const form = reactive({
  name: '',
  email: '',
  phone: '',
  message: '',
  botField: '',
});

const errors = reactive<Record<FieldKey, string>>({
  name: '',
  email: '',
  phone: '',
  message: '',
});

const touched = reactive<Record<FieldKey, boolean>>({
  name: false,
  email: false,
  phone: false,
  message: false,
});

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRegex = /^\+?[0-9\s\-()]{7,20}$/;

function validateField(key: FieldKey): boolean {
  const val = form[key];
  let msg = '';
  if (key === 'name') {
    if (!val) msg = t('contact.err.nameReq');
    else if (val.length < 2) msg = t('contact.err.nameMin');
    else if (!/^[\p{L}\s.'-]+$/u.test(val)) msg = t('contact.err.nameChars');
  } else if (key === 'email') {
    if (!val) msg = t('contact.err.emailReq');
    else if (!emailRegex.test(val)) msg = t('contact.err.emailBad');
  } else if (key === 'phone') {
    if (val && !phoneRegex.test(val)) msg = t('contact.err.phoneBad');
  } else if (key === 'message') {
    const trimmed = val.trim();
    if (!trimmed) msg = t('contact.err.msgReq');
    else if (trimmed.length < 10) msg = t('contact.err.msgMin', { n: 10 - trimmed.length });
  }
  errors[key] = msg;
  return !msg;
}

const touch = (key: FieldKey) => {
  touched[key] = true;
  validateField(key);
};

const recheck = (key: FieldKey) => {
  if (touched[key]) validateField(key);
};

const hasError = (key: FieldKey) => touched[key] && Boolean(errors[key]);
const fieldState = (key: FieldKey) => ({
  'is-error': hasError(key),
  'is-ok': touched[key] && !errors[key] && Boolean(form[key]),
});

async function handleSubmit() {
  (Object.keys(touched) as FieldKey[]).forEach((k) => {
    touched[k] = true;
  });

  const valid = (['name', 'email', 'phone', 'message'] as FieldKey[]).map(validateField).every(Boolean);
  if (!valid) {
    showToast('error', t('contact.toast.checkTitle'), t('contact.toast.checkMsg'));
    gsap.fromTo('.form .is-error', { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
    if (sendBtnEl.value) {
      gsap.fromTo(sendBtnEl.value, { x: -10 }, { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.25)' });
    }
    return;
  }

  if (form.botField && Date.now() - mountedAt < 3000) return;

  status.value = 'sending';
  try {
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const hasEmailJs = Boolean(serviceId && templateId && publicKey);

    if (hasEmailJs) {
      await emailjs.send(
        serviceId,
        templateId,
        {
          user_name: form.name,
          user_email: form.email,
          user_phone: form.phone || '—',
          message: form.message,
          reply_to: form.email,
          page: window.location.href,
        },
        { publicKey }
      );
    } else {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || 'N/A'}\n\n${form.message}`
      );
      window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
    }

    status.value = 'sent';
    if (planeEl.value) {
      gsap
        .timeline()
        .to(planeEl.value, { x: 70, y: -50, rotate: -20, opacity: 0, duration: 0.6, ease: 'power2.in' })
        .set(planeEl.value, { x: -40, y: 20, rotate: 0 })
        .to(planeEl.value, { x: 0, y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '+=1.6');
    }

    window.setTimeout(() => {
      if (status.value === 'sent') status.value = 'idle';
    }, 2800);

    if (hasEmailJs) {
      showToast('success', t('contact.toast.okTitle'), t('contact.toast.okMsg', { name: form.name.split(' ')[0] }));
      Object.assign(form, { name: '', email: '', phone: '', message: '' });
      (Object.keys(touched) as FieldKey[]).forEach((k) => {
        touched[k] = false;
      });
    } else {
      showToast(
        'info',
        t('contact.toast.mailtoTitle'),
        t('contact.toast.mailtoMsg', { email: CONTACT_INFO.email })
      );
    }
  } catch {
    status.value = 'error';
    if (sendBtnEl.value) {
      gsap.fromTo(sendBtnEl.value, { x: -10 }, { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.25)' });
    }
    window.setTimeout(() => {
      if (status.value === 'error') status.value = 'idle';
    }, 2400);
    showToast('error', t('contact.toast.failTitle'), t('contact.toast.failMsg', { email: CONTACT_INFO.email }));
  }
}

let ctx: gsap.Context | undefined;

function init() {
  if (!root.value) return;
  ctx = gsap.context(() => {
    if (track.value) {
      gsap.fromTo(track.value, { xPercent: 0 }, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
    }
    animateSplitHeading(root.value?.querySelector('.split') as HTMLElement | null);

    gsap.from('.contact-list li, .form > .field', {
      y: 20,
      opacity: 0,
      duration: 0.48,
      stagger: 0.03,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: '.contact-grid', start: 'top 95%' },
    });

    if (sendBtnEl.value) {
      gsap.fromTo(
        sendBtnEl.value,
        { y: 18, scale: 0.96, autoAlpha: 0 },
        {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.48,
          ease: 'back.out(1.4)',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: '.contact-grid', start: 'top 95%' },
        }
      );
    }
  }, root.value);
}

onUnmounted(() => {
  ctx?.revert();
});

defineExpose({ init });
</script>
