export interface StudyTable {
  columns: string[];
  rows: string[][];
}

export interface StudySection {
  id: string;
  title: string;
  verses?: string;
  paragraphs: string[];
  table?: StudyTable;
}

export interface GlossaryTerm {
  term: string;
  transliteration?: string;
  gloss: string;
}

export interface SourceItem {
  author: string;
  work: string;
  note?: string;
}

export type ChapterStatus = 'ready' | 'planned';

export interface ChapterMeta {
  number: number;
  title: string;
  subtitle: string;
  verseCount: number;
  partId: string;
  status: ChapterStatus;
}

export interface BookPart {
  id: string;
  title: string;
  range: string;
  color: string;
}

export interface ChapterStudy {
  number: number;
  overview: string;
  centralQuestion: string;
  sections: StudySection[];
  terms: GlossaryTerm[];
  reflectionPrompts: string[];
  sources: SourceItem[];
  readTime: string;
}
