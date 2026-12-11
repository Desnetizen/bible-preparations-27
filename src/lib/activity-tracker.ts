const ACTIVITY_KEY = '@bible_activity';

async function loadActivities(): Promise<string[]> {
  try {
    const { default: AsyncStorage } = await import('@react-native-async-storage/async-storage');
    const raw = await AsyncStorage.getItem(ACTIVITY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function saveActivities(activities: string[]): Promise<void> {
  try {
    const { default: AsyncStorage } = await import('@react-native-async-storage/async-storage');
    await AsyncStorage.setItem(ACTIVITY_KEY, JSON.stringify(activities.slice(-200)));
  } catch {
    // best effort
  }
}

export async function trackActivity(event: string, detail: string, meta?: Record<string, unknown>): Promise<void> {
  const entry = JSON.stringify({
    event,
    detail,
    meta,
    timestamp: new Date().toISOString(),
  });
  const activities = await loadActivities();
  activities.push(entry);
  await saveActivities(activities);
}
