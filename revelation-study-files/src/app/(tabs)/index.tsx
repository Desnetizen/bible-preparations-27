import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AccountCard } from '@/components/account-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { CHAPTER_COUNT, REVELATION_CHAPTERS } from '@/data/revelation';

export default function HomeScreen() {
  const ready = REVELATION_CHAPTERS.filter((chapter) => chapter.status === 'ready').length;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <AccountCard />

        <ThemedView style={styles.heroSection}>
          <Image
            source={require('@/assets/images/app-logo.png')}
            style={styles.logo}
            contentFit="contain"
          />
          <ThemedText type="title" style={styles.title}>
            Revelation
          </ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.centered}>
            A study of the last book of the Bible, read against its Old Testament background.
          </ThemedText>
        </ThemedView>

        <Link href={{ pathname: '/study/[chapter]', params: { chapter: '1' } }} asChild>
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [styles.cta, pressed && styles.pressed]}>
            <ThemedText type="smallBold" style={styles.ctaText}>
              Begin with Revelation 1
            </ThemedText>
          </Pressable>
        </Link>
        <ThemedText type="small" themeColor="textSecondary" style={styles.centered}>
          {ready} of {CHAPTER_COUNT} chapter studies available
        </ThemedText>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', flexDirection: 'row' },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.three,
  },
  logo: { width: 150, height: 150 },
  title: { textAlign: 'center' },
  centered: { textAlign: 'center' },
  cta: {
    alignSelf: 'stretch',
    alignItems: 'center',
    paddingVertical: Spacing.three,
    borderRadius: Spacing.four,
    backgroundColor: '#FFA400',
  },
  ctaText: { color: '#1A1000' },
  pressed: { opacity: 0.8 },
});
