import { Flame } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { Brand } from '@/constants/brand';

export type StreakBadgeProps = {
  count: number;
};

export function StreakBadge({ count }: StreakBadgeProps) {
  return (
    <View style={styles.container}>
      <Flame size={14} color="#fbbf24" strokeWidth={2} />
      <Text style={styles.count}>{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 20,
    backgroundColor: 'rgba(251, 191, 36, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.35)',
  },
  count: {
    color: Brand.text,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});
