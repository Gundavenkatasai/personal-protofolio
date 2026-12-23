<template>
  <div class="toast-stack" aria-live="polite">
    <div
      v-for="item in toastQueue"
      :key="item.id"
      :class="['sx-toast', `sx-toast-${item.type}`]"
      role="status"
    >
      <div class="sx-toast-icon">
        <i :class="iconFor(item.type)"></i>
      </div>
      <div>
        <div class="sx-toast-title">{{ item.title }}</div>
        <div v-if="item.message" class="sx-toast-msg">{{ item.message }}</div>
      </div>
      <button type="button" class="sx-toast-close" aria-label="Close" @click="dismissToast(item.id)">
        <i class="fa-solid fa-xmark"></i>
      </button>
      <span class="sx-toast-bar"></span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { dismissToast, toastQueue, type ToastType } from '../composables/useToast';

function iconFor(type: ToastType): string {
  if (type === 'success') return 'fa-solid fa-check';
  if (type === 'error') return 'fa-solid fa-xmark';
  return 'fa-solid fa-paper-plane';
}
</script>
