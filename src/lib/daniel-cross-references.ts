export type DanielCrossReference = {
  id: string;
  target_book: string;
  target_chapter: number;
  target_verse_start: number;
  target_verse_end: number | null;
  note: string | null;
};

const DANIEL_CROSS_REFERENCES: Record<string, DanielCrossReference[]> = {
  '1:1': [
    {
      id: 'dan-1-1-jer-25-1',
      target_book: 'Jeremiah',
      target_chapter: 25,
      target_verse_start: 1,
      target_verse_end: null,
      note: 'Daniel in the first year of Nebuchadnezzar.',
    },
  ],
  '2:1': [
    {
      id: 'dan-2-1-gen-41-1',
      target_book: 'Genesis',
      target_chapter: 41,
      target_verse_start: 1,
      target_verse_end: null,
      note: 'Nebuchadnezzar dreams, like Pharaoh.',
    },
  ],
  '3:1': [
    {
      id: 'dan-3-1-ex-3-2',
      target_book: 'Exodus',
      target_chapter: 3,
      target_verse_start: 2,
      target_verse_end: null,
      note: 'The fourth man in the fire.',
    },
  ],
  '6:1': [
    {
      id: 'dan-6-1-lions-den',
      target_book: 'Daniel',
      target_chapter: 6,
      target_verse_start: 1,
      target_verse_end: null,
      note: 'Daniel in the lions den.',
    },
  ],
};

export async function loadDanielCrossReferences(
  chapter: number,
  verse: number,
): Promise<DanielCrossReference[]> {
  const key = `${chapter}:${verse}`;
  return Promise.resolve(DANIEL_CROSS_REFERENCES[key] ?? []);
}
