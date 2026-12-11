import { Link, router, Stack, useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { StudyTableView } from '@/components/study/study-table';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts, MaxContentWidth, Spacing } from '@/constants/theme';
import {
  CHAPTER_COUNT,
  getChapterMeta,
  getChapterStudy,
  getPart,
  parseChapterParam,
} from '@/data/revelation';
import { useTheme } from '@/hooks/use-theme';

function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/study');
}

export default function ChapterScreen() {
  const { chapter: param } = useLocalSearchParams<{ chapter: string }>();
  const theme = useTheme();

  const number = parseChapterParam(param);
  const meta = number ? getChapterMeta(number) : undefined;
  const study = number ? getChapterStudy(number) : undefined;
  const part = meta ? getPart(meta.partId) : undefined;
  const accent = part?.color ?? theme.text;

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.safeArea}>
        <Pressable
          onPress={goBack}
          accessibilityRole="button"
          accessibilityLabel="Back to chapter list"
          hitSlop={12}
          style={styles.back}>
          <SymbolView
            tintColor={theme.text}
            name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }}
            size={18}
          />
          <ThemedText type="small">Chapters</ThemedText>
        </Pressable>

        <ScrollView contentContainerStyle={styles.content}>
          {!meta ? (
            <ThemedText>That chapter does not exist. Revelation has {CHAPTER_COUNT} chapters.</ThemedText>
          ) : (
            <>
              <View style={styles.header}>
                <ThemedText type="small" style={{ color: accent }}>
                  {part?.title}
                </ThemedText>
                <ThemedText type="subtitle">{meta.title}</ThemedText>
                <ThemedText themeColor="textSecondary">{meta.subtitle}</ThemedText>
                {study && (
                  <ThemedText type="small" themeColor="textSecondary">
                    {meta.verseCount} verses · {study.readTime}
                  </ThemedText>
                )}
              </View>

              {!study ? (
                <ThemedView type="backgroundElement" style={styles.notice}>
                  <ThemedText type="smallBold">This study is in preparation.</ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    Revelation 1 is complete. The remaining chapters will follow the same format.
                  </ThemedText>
                </ThemedView>
              ) : (
                <>
                  <ThemedText style={styles.prose}>{study.overview}</ThemedText>

                  <ThemedView type="backgroundElement" style={[styles.question, { borderLeftColor: accent }]}>
                    <ThemedText type="smallBold">Central question</ThemedText>
                    <ThemedText type="small">{study.centralQuestion}</ThemedText>
                  </ThemedView>

                  {study.sections.map((section) => (
                    <View key={section.id} style={styles.section}>
                      <ThemedText type="smallBold" style={styles.sectionTitle}>
                        {section.title}
                      </ThemedText>
                      {section.verses && (
                        <ThemedText type="small" themeColor="textSecondary">
                          {section.verses}
                        </ThemedText>
                      )}
                      {section.paragraphs.map((text, index) => (
                        <ThemedText key={index} style={styles.prose}>
                          {text}
                        </ThemedText>
                      ))}
                      {section.table && <StudyTableView table={section.table} />}
                    </View>
                  ))}

                  <View style={styles.section}>
                    <ThemedText type="smallBold" style={styles.sectionTitle}>
                      Terms
                    </ThemedText>
                    {study.terms.map((term) => (
                      <ThemedText key={term.term} type="small">
                        <ThemedText type="smallBold">{term.term}</ThemedText>
                        {term.transliteration ? ` (${term.transliteration})` : ''}
                        {`. ${term.gloss}`}
                      </ThemedText>
                    ))}
                  </View>

                  <View style={styles.section}>
                    <ThemedText type="smallBold" style={styles.sectionTitle}>
                      Questions for study
                    </ThemedText>
                    {study.reflectionPrompts.map((prompt, index) => (
                      <ThemedText key={index} style={styles.prose}>
                        {index + 1}. {prompt}
                      </ThemedText>
                    ))}
                  </View>

                  <View style={styles.section}>
                    <ThemedText type="smallBold" style={styles.sectionTitle}>
                      Sources
                    </ThemedText>
                    {study.sources.map((source) => (
                      <ThemedText key={source.work} type="small" themeColor="textSecondary">
                        {source.author}, {source.work}
                        {source.note ? `. ${source.note}` : ''}
                      </ThemedText>
                    ))}
                  </View>
                </>
              )}

              <View style={styles.pager}>
                {meta.number > 1 ? (
                  <Link
                    href={{ pathname: '/study/[chapter]', params: { chapter: String(meta.number - 1) } }}
                    replace>
                    <ThemedText type="link">← Revelation {meta.number - 1}</ThemedText>
                  </Link>
                ) : (
                  <View />
                )}
                {meta.number < CHAPTER_COUNT && (
                  <Link
                    href={{ pathname: '/study/[chapter]', params: { chapter: String(meta.number + 1) } }}
                    replace>
                    <ThemedText type="link">Revelation {meta.number + 1} →</ThemedText>
                  </Link>
                )}
              </View>
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center' },
  safeArea: { flex: 1, width: '100%', maxWidth: MaxContentWidth },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.two,
  },
  content: {
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.six,
    gap: Spacing.four,
  },
  header: { gap: Spacing.one },
  prose: {
    fontFamily: Fonts?.serif,
    fontSize: 17,
    lineHeight: 28,
    fontWeight: Platform.select({ android: 400 }) ?? 400,
  },
  notice: { borderRadius: Spacing.three, padding: Spacing.three, gap: Spacing.one },
  question: {
    borderLeftWidth: 3,
    borderRadius: Spacing.two,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  section: { gap: Spacing.two },
  sectionTitle: { fontSize: 20, lineHeight: 28 },
  pager: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: Spacing.three },
});
