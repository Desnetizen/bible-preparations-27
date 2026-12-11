import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { StudyTable } from '@/types/study';

/**
 * Tables are stacked as cards on mobile. The first column becomes the heading
 * of each card and the remaining columns are labelled beneath it.
 */
export function StudyTableView({ table }: { table: StudyTable }) {
  const [, ...labels] = table.columns;

  return (
    <ThemedView style={styles.list}>
      {table.rows.map(([heading, ...cells]) => (
        <ThemedView key={heading} type="backgroundElement" style={styles.card}>
          <ThemedText type="smallBold">{heading}</ThemedText>
          {cells.map((cell, index) => (
            <ThemedView key={labels[index]} type="backgroundElement" style={styles.cell}>
              <ThemedText type="small" themeColor="textSecondary">
                {labels[index]}
              </ThemedText>
              <ThemedText type="small">{cell}</ThemedText>
            </ThemedView>
          ))}
        </ThemedView>
      ))}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  list: { gap: Spacing.two },
  card: { borderRadius: Spacing.three, padding: Spacing.three, gap: Spacing.two },
  cell: { gap: Spacing.half },
});
