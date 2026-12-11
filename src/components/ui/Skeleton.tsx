import { StyleSheet, View } from 'react-native';

export function Skeleton({ width, height, borderRadius = 4, style }: { width: number | string; height: number | string; borderRadius?: number; style?: any }) {
  return (
    <View style={[styles.skeleton, { width, height, borderRadius }, style]} />
  );
}

export function TextSkeleton({ width, height, style }: { width: number | string; height: number | string; style?: any }) {
  return (
    <View style={[styles.skeleton, { width, height, borderRadius: 2 }, style]} />
  );
}

export function ImageSkeleton({ width, height, borderRadius = 0, style }: { width: number | string; height: number | string; borderRadius?: number; style?: any }) {
  return (
    <View style={[styles.skeleton, { width, height, borderRadius }, style]} />
  );
}

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 4,
    overflow: 'hidden',
  },
});
