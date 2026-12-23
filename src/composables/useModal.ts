import { reactive } from 'vue';
import type { ProjectItem } from '../data/projects';
import type { NoteArticle } from '../data/profile';

export const projectModalState = reactive<{
  open: boolean;
  list: ProjectItem[];
  index: number;
  origin: { x: number; y: number };
}>({
  open: false,
  list: [],
  index: 0,
  origin: { x: 0, y: 0 },
});

export function openProjectModal(project: ProjectItem, list: ProjectItem[], ev?: MouseEvent) {
  projectModalState.list = list;
  projectModalState.index = Math.max(
    0,
    list.findIndex((item) => item.id === project.id)
  );
  projectModalState.origin = ev
    ? { x: ev.clientX, y: ev.clientY }
    : { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  projectModalState.open = true;
}

export function closeProjectModal() {
  projectModalState.open = false;
}

export const noteModalState = reactive<{
  open: boolean;
  article: NoteArticle | null;
  origin: { x: number; y: number };
}>({
  open: false,
  article: null,
  origin: { x: 0, y: 0 },
});

export function openNoteModal(article: NoteArticle, ev?: MouseEvent) {
  noteModalState.article = article;
  noteModalState.origin = ev
    ? { x: ev.clientX, y: ev.clientY }
    : { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  noteModalState.open = true;
}

export function closeNoteModal() {
  noteModalState.open = false;
}
