import { Badge, CheckCircle, Flame } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { Brand } from '@/constants/brand';
import { Spacing } from '@/constants/theme';

export type BadgeSectionProps = {
  newBadgeIds: string[];
  streakCount: number;
};

export function BadgeSection({ newBadgeIds, streakCount }: BadgeSectionProps) {
  const allBadges = [
    { id: 'chapter-1', title: 'First Steps', subtitle: 'Completed Revelation 1', color: '#3DB8FF' },
    { id: 'streak-1', title: 'Day One', subtitle: 'Studied today', color: '#FFA400' },
    { id: 'streak-3', title: 'On a Roll', subtitle: '3-day streak', color: '#FFA400' },
    { id: 'streak-7', title: 'Week Warrior', subtitle: '7-day streak', color: '#FFA400' },
    { id: 'streak-30', title: 'Month Master', subtitle: '30-day streak', color: '#FFA400' },
  ];

  const earned = new Set(newBadgeIds);

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={styles.title}>Badges</Text>
        {streakCount > 0 && (
          <View style={styles.streakRow}>
            <Flame size={14} color="#fbbf24" strokeWidth={2} />
            <Text style={styles.streakText}>{streakCount}-day streak</Text>
          </View>
        )}
      </View>
      <View style={styles.grid}>
        {allBadges.map((badge) => {
          const isNew = earned.has(badge.id);
          return (
            <View key={badge.id} style={[styles.card, isNew && styles.cardNew]}>
              <View style={[styles.icon, { backgroundColor: isNew ? badge.color + '20' : 'rgba(255,255,255,0.06)' }]}>
                {isNew ? (
                  <CheckCircle size={16} color={badge.color} strokeWidth={2} />
                ) : (
                  <Badge size={16} color="#8b96a8" strokeWidth={1.5} />
                )}
              </View>
              <View style={styles.info}>
                <Text style={[styles.badgeTitle, isNew && styles.badgeTitleNew]}>{badge.title}</Text>
                <Text style={styles.badgeSubtitle}>{badge.subtitle}</Text>
              </View>
              {isNew && <View style={styles.newChip}><Text style={styles.newChipText}>NEW</Text></View>}
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: Spacing.four,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  title: {
    color: Brand.text,
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.4,
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  streakText: {
    color: Brand.textSecondary,
    fontSize: 11,
    fontWeight: '500',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  card: {
    width: 156,
    minHeight: 110,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    backgroundColor: 'rgba(255,255,255,0.03)',
    flexDirection: 'row',
    padding: 12,
    gap: 12,
    alignItems: 'center',
  },
  cardNew: {
    borderColor: 'rgba(99, 102, 241, 0.5)',
    backgroundColor: 'rgba(99, 102, 241, 0.05)',
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
  },
  badgeTitle: {
    color: Brand.text,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  badgeTitleNew: {
    color: '#818cf8',
  },
  badgeSubtitle: {
    color: Brand.textSecondary,
    fontSize: 10,
    lineHeight: 14,
  },
  newChip: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#818cf8',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  newChipText: {
    color: '#ffffff',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});
