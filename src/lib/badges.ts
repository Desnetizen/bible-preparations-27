export type BadgeId = string;

function awardBadgesForChapter(chapter: number): BadgeId[] {
  return [`daniel-chapter-${chapter}`];
}

export function getEarnedBadges(completedChapters: number[]): BadgeId[] {
  const badges: BadgeId[] = [];

  for (const chapter of completedChapters) {
    badges.push(...awardBadgesForChapter(chapter));
  }

  if (completedChapters.length >= 3) badges.push('daniel-milestone-3');
  if (completedChapters.length >= 6) badges.push('daniel-milestone-6');
  if (completedChapters.length >= 12) badges.push('daniel-milestone-12');

  // Deduplicate preserving order
  return badges.filter((id, index) => badges.indexOf(id) === index);
}
