import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ChapterRow } from '@/components/study/chapter-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { REVELATION_PARTS, chaptersInPart } from '@/data/revelation';

export default function StudyScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView
          contentContainerStyle={styles.content}
          contentInsetAdjustmentBehavior="automatic">
          <View style={styles.header}>
            <ThemedText type="subtitle">Revelation</ThemedText>
            <ThemedText themeColor="textSecondary">
              A chapter-by-chapter study with attention to the Old Testament background, the Greek
              text, and the history of interpretation.
            </ThemedText>
          </View>

          {REVELATION_PARTS.map((part) => (
            <View key={part.id} style={styles.part}>
              <View style={styles.partHeader}>
                <View style={[styles.swatch, { backgroundColor: part.color }]} />
                <ThemedText type="smallBold">{part.title}</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  {part.range}
                </ThemedText>
              </View>
              {chaptersInPart(part.id).map((chapter) => (
                <ChapterRow key={chapter.number} chapter={chapter} color={part.color} />
              ))}
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center' },
  safeArea: { flex: 1, width: '100%', maxWidth: MaxContentWidth },
  content: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.five,
    gap: Spacing.four,
  },
  header: { gap: Spacing.two },
  part: { gap: Spacing.two },
  partHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  swatch: { width: 10, height: 10, borderRadius: 5 },
});
