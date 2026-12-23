import { reactive } from 'vue';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastItem {
  id: number;
  type: ToastType;
  title: string;
  message?: string;
}

export const toastQueue = reactive<ToastItem[]>([]);

let seq = 1;

export function showToast(type: ToastType, title: string, message?: string) {
  const id = seq++;
  if (toastQueue.length >= 3) toastQueue.shift();
  toastQueue.push({ id, type, title, message });
  window.setTimeout(() => {
    const idx = toastQueue.findIndex((t) => t.id === id);
    if (idx >= 0) toastQueue.splice(idx, 1);
  }, 4500);
}

export function dismissToast(id: number) {
  const idx = toastQueue.findIndex((t) => t.id === id);
  if (idx >= 0) toastQueue.splice(idx, 1);
}
