import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY_COMPLETED = '@rev_progress_completed';
const STORAGE_KEY_STREAK = '@rev_progress_streak';
const STORAGE_KEY_BADGES = '@rev_progress_badges';

const TOTAL_CHAPTERS = 22;

export type BadgeId = string;

interface StreakState {
  count: number;
  lastDate: string | null;
}

function todayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function awardBadgesForChapter(chapter: number): BadgeId[] {
  return [`chapter-${chapter}`];
}

function awardBadgesForStreak(count: number): BadgeId[] {
  const badges: BadgeId[] = [];
  if (count >= 30) badges.push('streak-30');
  if (count >= 7) badges.push('streak-7');
  if (count >= 3) badges.push('streak-3');
  if (count >= 1) badges.push('streak-1');
  return badges;
}

export function useRevProgress() {
  const [completedChapters, setCompletedChapters] = useState<number[]>([]);
  const [streak, setStreak] = useState<StreakState>({ count: 0, lastDate: null });
  const [seenBadgeIds, setSeenBadgeIds] = useState<BadgeId[]>([]);

  // Load persisted state on mount
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [completedRaw, streakRaw, badgesRaw] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEY_COMPLETED),
          AsyncStorage.getItem(STORAGE_KEY_STREAK),
          AsyncStorage.getItem(STORAGE_KEY_BADGES),
        ]);

        if (!mounted) return;

        const completed = completedRaw ? JSON.parse(completedRaw) : [];
        const streakState = streakRaw ? JSON.parse(streakRaw) : { count: 0, lastDate: null };
        const badges = badgesRaw ? JSON.parse(badgesRaw) : [];

        setCompletedChapters(Array.isArray(completed) ? completed : []);
        setStreak(streakState);
        setSeenBadgeIds(Array.isArray(badges) ? badges : []);
      } catch {
        // Ignore storage errors, start from empty state
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  // Persist completed chapters whenever they change
  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY_COMPLETED, JSON.stringify(completedChapters));
  }, [completedChapters]);

  // Persist streak whenever it changes
  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY_STREAK, JSON.stringify(streak));
  }, [streak]);

  // Persist badge history whenever it changes
  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY_BADGES, JSON.stringify(seenBadgeIds));
  }, [seenBadgeIds]);

  const toggleChapter = useCallback((chapter: number) => {
    setCompletedChapters((prev) => {
      const next = prev.includes(chapter)
        ? prev.filter((c) => c !== chapter)
        : [...prev, chapter].sort((a, b) => a - b);
      return next;
    });
  }, []);

  const recordToday = useCallback(() => {
    setStreak((prev) => {
      const today = todayKey();
      let nextCount = prev.lastDate === today ? prev.count : prev.count + 1;
      if (prev.lastDate !== null && prev.lastDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
        if (prev.lastDate !== yesterdayKey) {
          nextCount = 1;
        }
      }
      return { count: nextCount, lastDate: today };
    });
  }, []);

  const newBadgeIds = useMemo(() => {
    const earned: BadgeId[] = [];

    for (const chapter of completedChapters) {
      earned.push(...awardBadgesForChapter(chapter));
    }

    earned.push(...awardBadgesForStreak(streak.count));

    // Deduplicate preserving order
    const uniqueEarned = earned.filter((id, i) => earned.indexOf(id) === i);

    const newBadges = uniqueEarned.filter((id) => !seenBadgeIds.includes(id));
    return newBadges;
  }, [completedChapters, streak.count, seenBadgeIds]);

  const progressPercent = useMemo(() => {
    return Math.round((completedChapters.length / TOTAL_CHAPTERS) * 100);
  }, [completedChapters.length]);

  return {
    completedChapters,
    toggleChapter,
    streakCount: streak.count,
    recordToday,
    newBadgeIds,
    progressPercent,
    totalChapters: TOTAL_CHAPTERS,
  };
}
