import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { ChapterMeta } from '@/types/study';

export function ChapterRow({ chapter, color }: { chapter: ChapterMeta; color: string }) {
  const ready = chapter.status === 'ready';

  return (
    <Link href={{ pathname: '/study/[chapter]', params: { chapter: String(chapter.number) } }} asChild>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${chapter.title}, ${chapter.subtitle}${ready ? '' : ', in preparation'}`}
        style={({ pressed }) => pressed && styles.pressed}>
        <ThemedView type="backgroundElement" style={styles.row}>
          <View style={[styles.badge, { backgroundColor: `${color}26`, borderColor: color }]}>
            <ThemedText type="smallBold" style={{ color }}>
              {chapter.number}
            </ThemedText>
          </View>
          <ThemedView type="backgroundElement" style={styles.text}>
            <ThemedText type="smallBold">{chapter.subtitle}</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {chapter.title} · {chapter.verseCount} verses
              {ready ? '' : ' · In preparation'}
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
  badge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { flex: 1, gap: Spacing.half },
  pressed: { opacity: 0.7 },
});
