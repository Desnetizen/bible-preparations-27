import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams } from 'expo-router';
import { BookOpen, ChevronLeft, ChevronRight } from 'lucide-react-native';
import { useCallback } from 'react';
import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { StreakBadge } from '@/components/StreakBadge';
import { Brand } from '@/constants/brand';
import { useRevProgress } from '@/hooks/use-rev-progress';

const REVELATION_VERSES: Record<number, { verse: number; text: string }[]> = {
  1: [
    { verse: 1, text: 'The revelation of Jesus Christ, which God gave him to show his servants what must soon take place.' },
    { verse: 2, text: 'He made it known by sending his angel to his servant John,' },
    { verse: 3, text: 'Blessed is the one who reads aloud the words of this prophecy, and blessed are those who hear it and take to heart what is written in it, because the time is near.' },
    { verse: 4, text: 'John, To the seven churches in the province of Asia: Grace and peace to you from him who is, and who was, and who is to come, and from the seven spirits before his throne,' },
    { verse: 5, text: 'and from Jesus Christ, who is the faithful witness, the firstborn from the dead, and the ruler of the kings of the earth.' },
    { verse: 6, text: 'To him who loves us and has freed us from our sins by his blood,' },
    { verse: 7, text: 'Look, he is coming with the clouds, and every eye will see him, even those who pierced him; and all peoples on earth will mourn because of him. So shall it be! Amen.' },
    { verse: 8, text: '“I am the Alpha and the Omega,” says the Lord God, “who is, and who was, and who is to come, the Almighty.”' },
  ],
  2: [
    { verse: 1, text: 'To the angel of the church in Ephesus write: These are the words of him who holds the seven stars in his right hand and walks among the seven golden lampstands.' },
    { verse: 2, text: 'I know your deeds, your hard work and your perseverance.' },
    { verse: 3, text: 'You have persevered and have endured hardships for my name, and have not grown weary.' },
    { verse: 4, text: 'Yet I hold this against you: You have forsaken the love you had at first.' },
    { verse: 5, text: 'Remember the height from which you have fallen! Repent and do the things you did at first.' },
  ],
  3: [
    { verse: 1, text: 'To the angel of the church in Sardis write: These are the words of him who holds the seven spirits of God and the seven stars.' },
    { verse: 2, text: 'Wake up! Strengthen what remains and is about to die, for I have found your deeds unfinished in the sight of my God.' },
    { verse: 3, text: 'Remember, therefore, what you have received and heard; obey it, and repent.' },
    { verse: 4, text: 'Yet you have a few people in Sardis who have not soiled their clothes.' },
    { verse: 5, text: 'The one who is victorious will, like them, be dressed in white.' },
  ],
  4: [
    { verse: 1, text: 'After this I looked, and there before me was a door standing open in heaven.' },
    { verse: 2, text: 'At once I was in the Spirit, and there before me was a throne in heaven with someone sitting on it.' },
    { verse: 3, text: 'And the one who sat there had the appearance of jasper and ruby.' },
    { verse: 4, text: 'Surrounding the throne were twenty-four other thrones, and seated on them were twenty-four elders.' },
    { verse: 5, text: 'From the throne came flashes of lightning, rumblings and peals of thunder.' },
  ],
};

export default function BibleScreen() {
  const { book, chapter, verse } = useLocalSearchParams();
  const { completedChapters, toggleChapter, streakCount, recordToday, progressPercent } = useRevProgress();

  const chapterNum = chapter ? Number(chapter) : 1;
  const verseNum = verse ? Number(verse) : 1;
  const bookName = Array.isArray(book) ? book[0] : book ?? 'Revelation';
  const verses = REVELATION_VERSES[chapterNum] ?? [];
  const currentVerse = verses.find((v) => v.verse === verseNum) ?? verses[0];
  const isCompleted = completedChapters.includes(chapterNum);

  const totalChapters = 22;
  const hasPrev = chapterNum > 1;
  const hasNext = chapterNum < totalChapters;

  const onChapterComplete = useCallback(() => {
    if (!isCompleted) {
      toggleChapter(chapterNum);
      recordToday();
    }
  }, [isCompleted, chapterNum, toggleChapter, recordToday]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Pressable
          onPress={() => {}}
          accessibilityLabel="Back"
          style={styles.backButton}
        >
          <ChevronLeft size={20} color="#c8deff" strokeWidth={2.4} />
        </Pressable>
        <View style={styles.titleWrapper}>
          <Text style={styles.bookTitle}>{bookName}</Text>
          <Text style={styles.chapterTitle}>Chapter {chapterNum}</Text>
        </View>
        <Pressable
          onPress={onChapterComplete}
          style={({ pressed }) => [styles.completeButton, pressed && styles.completeButtonPressed]}
        >
          <BookOpen size={14} color={isCompleted ? '#10b981' : '#8b96a8'} strokeWidth={2} />
          <Text style={[styles.completeButtonText, isCompleted && styles.completeButtonTextDone]}>
            {isCompleted ? 'Completed' : 'Mark Complete'}
          </Text>
        </Pressable>
      </View>

      <View style={styles.progressWrap}>
        <LinearGradient
          colors={['rgba(255,164,0,0.15)', 'transparent'] as const}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.progressGradient}
        />
        <View style={styles.progressContainer}>
          <Text style={styles.progressLabel}>Reading Progress</Text>
          <View style={styles.progressBarTrack}>
            <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
          </View>
          <Text style={styles.progressText}>{`${progressPercent}% of Revelation`}</Text>
        </View>
      </View>

      <View style={styles.content}>
        {verses.length > 0 ? (
          <Animated.View entering={FadeInDown.delay(60).springify()} style={styles.verseCard}>
            <View style={styles.verseRefRow}>
              <Text style={styles.verseRef}>{bookName} {chapterNum}:{currentVerse.verse}</Text>
              {isCompleted && (
                <View style={styles.doneChip}>
                  <Text style={styles.doneChipText}>✓</Text>
                </View>
              )}
            </View>
            <Text style={styles.verseText}>{currentVerse.text}</Text>
            <View style={styles.verseNavRow}>
              <Pressable
                disabled={verseNum <= 1}
                onPress={() => {}}
                style={[{ opacity: verseNum <= 1 ? 0.4 : 1 }, styles.verseNavButton]}
              >
                <ChevronLeft size={14} color="#8b96a8" strokeWidth={2.2} />
              </Pressable>
              <Text style={styles.verseCounter}>{currentVerse.verse} of {verses.length}</Text>
              <Pressable
                disabled={verseNum >= verses.length}
                onPress={() => {}}
                style={[{ opacity: verseNum >= verses.length ? 0.4 : 1 }, styles.verseNavButton]}
              >
                <ChevronRight size={14} color="#8b96a8" strokeWidth={2.2} />
              </Pressable>
            </View>
          </Animated.View>
        ) : (
          <View style={styles.emptyState}>
            <BookOpen size={48} color="rgba(255,255,255,0.15)" strokeWidth={1} />
            <Text style={styles.emptyTitle}>No text available yet</Text>
            <Text style={styles.emptySubtitle}>The study for {bookName} {chapterNum} is in preparation.</Text>
          </View>
        )}
      </View>

      <View style={styles.chapterNav}>
        <Pressable
          disabled={!hasPrev}
          onPress={() => {}}
          style={[{ opacity: hasPrev ? 1 : 0.4 }, styles.navButton]}
        >
          <ChevronLeft size={18} color="#c8deff" strokeWidth={2.4} />
          <Text style={styles.navLabel}>Previous</Text>
        </Pressable>
        <Pressable
          disabled={!hasNext}
          onPress={() => {}}
          style={[{ opacity: hasNext ? 1 : 0.4 }, styles.navButton]}
        >
          <Text style={styles.navLabel}>Next</Text>
          <ChevronRight size={18} color="#c8deff" strokeWidth={2.4} />
        </Pressable>
      </View>

      <View style={styles.footer}>
        <StreakBadge count={streakCount} />
        <Text style={styles.footerText}>
          {completedChapters.length} of {totalChapters} chapters read
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Brand.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  backButton: {
    padding: 6,
    borderRadius: 6,
  },
  titleWrapper: {
    flex: 1,
    alignItems: 'center',
  },
  bookTitle: {
    color: Brand.info,
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.5,
    fontFamily: 'Cinzel',
  },
  chapterTitle: {
    color: '#b6c9ea',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
    fontFamily: 'Inter',
  },
  completeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  completeButtonPressed: {
    opacity: 0.7,
  },
  completeButtonText: {
    color: '#c8deff',
    fontSize: 11,
    fontWeight: '700',
  },
  completeButtonTextDone: {
    color: '#10b981',
  },

  progressWrap: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
  },
  progressGradient: { ...StyleSheet.absoluteFill, height: 40 },
  progressContainer: { gap: 6 },
  progressLabel: {
    color: '#8b96a8',
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    fontFamily: 'Inter',
  },
  progressBarTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.08)',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFA400',
  },
  progressText: {
    color: Brand.info,
    fontSize: 11,
    fontWeight: '700',
    fontFamily: 'Inter',
  },

  content: { flex: 1, paddingHorizontal: 16, paddingBottom: 16 },
  verseCard: {
    backgroundColor: '#0a1430',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,164,0,0.18)',
    overflow: 'hidden',
    padding: 20,
  },
  verseRefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  verseRef: {
    color: '#FFA400',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
    fontFamily: 'Inter',
  },
  doneChip: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#10b981',
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneChipText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '800',
  },
  verseText: {
    color: '#ffffff',
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'Inter',
    fontWeight: '400',
    marginBottom: 14,
  },
  verseNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  verseNavButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  verseCounter: {
    color: '#8b96a8',
    fontSize: 11,
    fontWeight: '600',
    fontFamily: 'Inter',
  },

  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  emptyTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'Inter',
  },
  emptySubtitle: {
    color: '#8b96a8',
    fontSize: 13,
    fontFamily: 'Inter',
    textAlign: 'center',
  },

  chapterNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.06)',
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  navLabel: {
    color: '#c8deff',
    fontSize: 13,
    fontWeight: '600',
    fontFamily: 'Inter',
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 14,
  },
  footerText: {
    color: '#8b96a8',
    fontSize: 12,
    fontWeight: '500',
    fontFamily: 'Inter',
  },
});
