import { View, StyleSheet, Text, Pressable } from 'react-native';
import { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react-native';
import Reanimated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
  interpolate,
} from 'react-native-reanimated';

type BadgeEarnedToastProps = {
  badges: string[];
  onComplete: () => void;
  onPress: (badge: string) => void;
};

export function BadgeEarnedToast({
  badges,
  onComplete,
  onPress,
}: BadgeEarnedToastProps) {
  const badge = badges[0];
  const anim = useSharedValue(0);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(anim.value, [0, 1], [60, 0]) }],
  }));

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    anim.value = withTiming(1, { duration: 300 });

    const timer = setTimeout(() => {
      anim.value = withTiming(0, { duration: 300 }, () => {
        runOnJS(onComplete)();
      });
    }, 4000);

    return () => clearTimeout(timer);
  }, [anim, onComplete]);

  if (!badge) return null;

  return (
    <Reanimated.View style={[styles.container, animStyle]}>
      <Pressable style={styles.badgeContainer} onPress={() => onPress(badge)}>
        <View style={styles.iconWrap}>
          <CheckCircle2 size={20} color="#16a34a" strokeWidth={2.5} />
        </View>
        <View style={styles.textWrap}>
          <Text style={styles.title}>Badge earned</Text>
          <Text style={styles.subtitle}>{badge}</Text>
        </View>
        <View style={styles.closeWrap}>
          <X size={16} color="#64748b" strokeWidth={2} />
        </View>
      </Pressable>
    </Reanimated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    zIndex: 1000,
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0f172a',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
    padding: 12,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#16a34a',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    color: '#f1f5f9',
    fontSize: 13,
    fontWeight: '700',
  },
  subtitle: {
    color: '#93c5fd',
    fontSize: 11,
    fontWeight: '600',
  },
  closeWrap: {
    padding: 4,
  },
});
