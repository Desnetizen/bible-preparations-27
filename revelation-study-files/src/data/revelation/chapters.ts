import type { BookPart, ChapterMeta } from '@/types/study';

/** Divisions of the book, each with an accent color for its chapters. */
export const REVELATION_PARTS: BookPart[] = [
  { id: 'introduction', title: 'Introduction and Commission', range: '1', color: '#FFA400' },
  { id: 'churches', title: 'The Seven Churches', range: '2–3', color: '#3DB8FF' },
  { id: 'throne', title: 'The Throne Room', range: '4–5', color: '#C9A227' },
  { id: 'seals', title: 'The Seals', range: '6–7', color: '#E5645B' },
  { id: 'trumpets', title: 'The Trumpets', range: '8–11', color: '#B07CF0' },
  { id: 'controversy', title: 'The Great Controversy', range: '12–14', color: '#4FB286' },
  { id: 'bowls', title: 'The Bowls', range: '15–16', color: '#E8884A' },
  { id: 'babylon', title: 'Babylon', range: '17–18', color: '#8C93A8' },
  { id: 'return', title: 'Return and Judgment', range: '19–20', color: '#5B8DEF' },
  { id: 'new-creation', title: 'New Creation', range: '21–22', color: '#5CC8B7' },
];

const planned = (
  number: number,
  title: string,
  subtitle: string,
  verseCount: number,
  partId: string,
): ChapterMeta => ({ number, title, subtitle, verseCount, partId, status: 'planned' });

export const REVELATION_CHAPTERS: ChapterMeta[] = [
  {
    number: 1,
    title: 'Revelation 1',
    subtitle: 'The Unveiling of Christ',
    verseCount: 20,
    partId: 'introduction',
    status: 'ready',
  },
  planned(2, 'Revelation 2', 'Letters to Ephesus, Smyrna, Pergamum, and Thyatira', 29, 'churches'),
  planned(3, 'Revelation 3', 'Letters to Sardis, Philadelphia, and Laodicea', 22, 'churches'),
  planned(4, 'Revelation 4', 'The Throne in Heaven', 11, 'throne'),
  planned(5, 'Revelation 5', 'The Scroll and the Lamb', 14, 'throne'),
  planned(6, 'Revelation 6', 'The First Six Seals', 17, 'seals'),
  planned(7, 'Revelation 7', 'The Sealed and the Great Multitude', 17, 'seals'),
  planned(8, 'Revelation 8', 'The Seventh Seal and the First Four Trumpets', 13, 'trumpets'),
  planned(9, 'Revelation 9', 'The Fifth and Sixth Trumpets', 21, 'trumpets'),
  planned(10, 'Revelation 10', 'The Angel and the Little Scroll', 11, 'trumpets'),
  planned(11, 'Revelation 11', 'The Two Witnesses and the Seventh Trumpet', 19, 'trumpets'),
  planned(12, 'Revelation 12', 'The Woman, the Child, and the Dragon', 17, 'controversy'),
  planned(13, 'Revelation 13', 'The Two Beasts', 18, 'controversy'),
  planned(14, 'Revelation 14', 'The Lamb on Zion and the Three Angels', 20, 'controversy'),
  planned(15, 'Revelation 15', 'The Song of Moses and of the Lamb', 8, 'bowls'),
  planned(16, 'Revelation 16', 'The Seven Bowls', 21, 'bowls'),
  planned(17, 'Revelation 17', 'The Woman on the Beast', 18, 'babylon'),
  planned(18, 'Revelation 18', 'The Fall of Babylon', 24, 'babylon'),
  planned(19, 'Revelation 19', 'The Wedding Supper and the Rider on the White Horse', 21, 'return'),
  planned(20, 'Revelation 20', 'The Thousand Years', 15, 'return'),
  planned(21, 'Revelation 21', 'The New Jerusalem', 27, 'new-creation'),
  planned(22, 'Revelation 22', 'The River, the Tree, and the Final Invitation', 21, 'new-creation'),
];
