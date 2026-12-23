<template>
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <template v-if="name === 'react'">
      <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="#61DAFB" stroke-width="1.4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" fill="none" stroke="#61DAFB" stroke-width="1.4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" fill="none" stroke="#61DAFB" stroke-width="1.4" />
    </template>
    <template v-else-if="name === 'typescript'">
      <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
      <text x="12" y="17" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800" font-family="sans-serif">TS</text>
    </template>
    <template v-else-if="name === 'javascript'">
      <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
      <text x="13" y="17" text-anchor="middle" fill="#000" font-size="10.5" font-weight="800" font-family="sans-serif">JS</text>
    </template>
    <template v-else-if="name === 'nodejs'">
      <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="none" stroke="#5FA04E" stroke-width="2" />
      <path d="M9.2 15.5V8.5L14.8 15.5V8.5" fill="none" stroke="#5FA04E" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
    </template>
    <template v-else-if="name === 'express'">
      <rect x="2" y="3" width="20" height="18" rx="4" fill="#18181b" stroke="var(--line)" stroke-width="1.4" />
      <text x="12" y="15.5" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="800" font-family="sans-serif" letter-spacing="-0.5">ex</text>
    </template>
    <template v-else-if="name === 'mongodb'">
      <path d="M12 2C12 2 18 7.5 18 13C18 16.5 15.5 19.4 12.6 20.4L12 22L11.4 20.4C8.5 19.4 6 16.5 6 13C6 7.5 12 2 12 2Z" fill="#47A248" />
    </template>
    <template v-else-if="name === 'postgresql'">
      <path d="M16.5 4.5C14.8 3.2 12.6 3.5 11.4 4.4C10.2 3.5 7.9 3.4 6.3 4.8C4.4 6.4 4.3 9.7 5.5 12.1C6.5 14 8.2 14.9 9.5 14.8L9.6 18.8C9.6 20 10.6 20.8 11.8 20.6C12.8 20.4 13.5 19.6 13.5 18.5V16.2C14.8 16.2 16.1 15.8 17.2 14.8C19.2 13 19.5 8.5 18.4 6.3C17.9 5.4 17.2 5 16.5 4.5Z" fill="none" stroke="#336791" stroke-width="1.8" stroke-linejoin="round" />
      <circle cx="9.2" cy="9.2" r="1" fill="#336791" />
      <circle cx="14.5" cy="9.2" r="1" fill="#336791" />
      <path d="M11.6 12.5V17.8" stroke="#336791" stroke-width="1.8" stroke-linecap="round" />
    </template>
    <template v-else-if="name === 'fastapi'">
      <circle cx="12" cy="12" r="10" fill="#009688" />
      <path d="M13 5L7 13H12L11 19L17 11H12L13 5Z" fill="#fff" />
    </template>
    <template v-else-if="name === 'python'">
      <path d="M12 2C8.5 2 8.8 3.5 8.8 3.5V6H12.2V7H7.2C4.5 7 4 9.2 4 11.8C4 14.5 4.8 16.5 7.2 16.5H8.8V14.2C8.8 12.5 10.1 11.2 11.8 11.2H15.5C16.9 11.2 17.8 10 17.8 8.6V4.5C17.8 3 15.5 2 12 2Z" fill="#3776AB" />
      <path d="M12 22C15.5 22 15.2 20.5 15.2 20.5V18H11.8V17H16.8C19.5 17 20 14.8 20 12.2C20 9.5 19.2 7.5 16.8 7.5H15.2V9.8C15.2 11.5 13.9 12.8 12.2 12.8H8.5C7.1 12.8 6.2 14 6.2 15.4V19.5C6.2 21 8.5 22 12 22Z" fill="#FFD343" />
    </template>
    <template v-else-if="name === 'tailwind'">
      <path d="M12 6C9 6 7.5 7.5 7 10.5C8 9 9.2 8.5 10.7 8.9C11.6 9.1 12.2 9.8 12.9 10.5C14 11.6 15.2 12.8 18 12.8C21 12.8 22.5 11.3 23 8.3C22 9.8 20.8 10.3 19.3 9.9C18.4 9.7 17.8 9 17.1 8.3C16 7.2 14.8 6 12 6ZM6 13.2C3 13.2 1.5 14.7 1 17.7C2 16.2 3.2 15.7 4.7 16.1C5.6 16.3 6.2 17 6.9 17.7C8 18.8 9.2 20 12 20C15 20 16.5 18.5 17 15.5C16 17 14.8 17.5 13.3 17.1C12.4 16.9 11.8 16.2 11.1 15.5C10 14.4 8.8 13.2 6 13.2Z" fill="#06B6D4" />
    </template>
    <template v-else-if="name === 'cpp'">
      <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599C" />
      <text x="12" y="15" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="800" font-family="sans-serif">C++</text>
    </template>
    <template v-else-if="name === 'java'">
      <path d="M9 17C9 17 7 18.2 12 18.5C17 18.8 15 17 15 17M8 14C8 14 5.5 15.4 12 15.8C18.5 16.2 16 14 16 14M13 4C14 6.5 10.5 7.5 12 10.5" fill="none" stroke="#ED8B00" stroke-width="1.8" stroke-linecap="round" />
    </template>
    <template v-else-if="name === 'vite'">
      <polygon points="21,4 12,21 3,4 12,8" fill="#646CFF" />
      <polygon points="15,4 11,14 9,9" fill="#FFD62E" />
    </template>
    <template v-else-if="name === 'gsap'">
      <circle cx="12" cy="12" r="10" fill="#88CE02" />
      <path d="M13 6L8 13H12L11 18L16 11H12L13 6Z" fill="#0d0d0d" />
    </template>
    <template v-else-if="name === 'socketio'">
      <circle cx="12" cy="12" r="9.5" fill="none" stroke="var(--fg)" stroke-width="2" />
      <path d="M13.5 6.5L8.5 12.5H12L10.5 17.5L15.5 11.5H12L13.5 6.5Z" fill="var(--fg)" />
    </template>
    <template v-else-if="name === 'webrtc'">
      <circle cx="12" cy="7" r="3" fill="#FF2D20" />
      <circle cx="7" cy="16" r="3" fill="#4285F4" />
      <circle cx="17" cy="16" r="3" fill="#34A853" />
    </template>
    <template v-else-if="name === 'gcp'">
      <path d="M7 18H17A4 4 0 0 0 17.5 10.1A5.5 5.5 0 0 0 6.8 9A4.5 4.5 0 0 0 7 18Z" fill="none" stroke="#4285F4" stroke-width="2" />
    </template>
    <template v-else-if="name === 'prisma'">
      <polygon points="12,3 20,17 9,20 4,14" fill="none" stroke="var(--fg)" stroke-width="2" stroke-linejoin="round" />
    </template>
    <template v-else-if="name === 'mysql'">
      <ellipse cx="12" cy="7" rx="7" ry="3" fill="none" stroke="#4479A1" stroke-width="1.8" />
      <path d="M5 7V17C5 18.7 8.1 20 12 20C15.9 20 19 18.7 19 17V7" fill="none" stroke="#4479A1" stroke-width="1.8" />
    </template>
    <template v-else-if="name === 'git'">
      <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
      <circle cx="12" cy="9" r="1.6" fill="#fff" />
      <circle cx="12" cy="15" r="1.6" fill="#fff" />
      <circle cx="15" cy="12" r="1.6" fill="#fff" />
    </template>
    <template v-else-if="name === 'figma'">
      <circle cx="14.5" cy="12" r="2.5" fill="#1ABCFE" />
      <circle cx="9.5" cy="7" r="2.5" fill="#F24E1E" />
      <circle cx="14.5" cy="7" r="2.5" fill="#FF7262" />
      <circle cx="9.5" cy="12" r="2.5" fill="#A259FF" />
      <circle cx="9.5" cy="17" r="2.5" fill="#0ACF83" />
    </template>
    <template v-else>
      <polygon points="12,4 21,19 3,19" fill="var(--fg)" />
    </template>
  </svg>
</template>

<script setup lang="ts">
import type { SkillKey } from '../data/profile';

defineProps<{
  name: SkillKey;
}>();
</script>
