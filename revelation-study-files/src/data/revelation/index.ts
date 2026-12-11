import type { BookPart, ChapterMeta, ChapterStudy } from '@/types/study';

import { REVELATION_CHAPTERS, REVELATION_PARTS } from './chapters';
import { chapter01 } from './chapter-01';

export { REVELATION_CHAPTERS, REVELATION_PARTS };

export const CHAPTER_COUNT = REVELATION_CHAPTERS.length;

/** Guides are registered here as they are written. */
const STUDIES: Record<number, ChapterStudy> = {
  1: chapter01,
};

export function getChapterMeta(number: number): ChapterMeta | undefined {
  return REVELATION_CHAPTERS.find((chapter) => chapter.number === number);
}

export function getChapterStudy(number: number): ChapterStudy | undefined {
  return STUDIES[number];
}

export function getPart(partId: string): BookPart | undefined {
  return REVELATION_PARTS.find((part) => part.id === partId);
}

export function chaptersInPart(partId: string): ChapterMeta[] {
  return REVELATION_CHAPTERS.filter((chapter) => chapter.partId === partId);
}

/** Accepts a raw route param and returns a valid chapter number, or null. */
export function parseChapterParam(value: string | string[] | undefined): number | null {
  const raw = Array.isArray(value) ? value[0] : value;
  const parsed = Number(raw);
  return Number.isInteger(parsed) && parsed >= 1 && parsed <= CHAPTER_COUNT ? parsed : null;
}
