import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = '@daniel_progress_completed';

export function useDanielProgress() {
  const [completedChapters, setCompletedChapters] = useState<number[]>([]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        const completed = raw ? JSON.parse(raw) : [];
        if (!mounted) return;
        setCompletedChapters(Array.isArray(completed) ? completed : []);
      } catch {
        setCompletedChapters([]);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(completedChapters));
  }, [completedChapters]);

  const saveDanielProgress = useCallback((chapters: number[]) => {
    setCompletedChapters(chapters);
  }, []);

  return {
    completedChapters,
    saveDanielProgress,
  };
}
