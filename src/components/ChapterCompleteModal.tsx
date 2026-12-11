import { View, StyleSheet, Text, Pressable, Modal, TouchableWithoutFeedback } from 'react-native';
import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react-native';

type ChapterCompleteModalProps = {
  visible: boolean;
  chapter: number;
  totalChapters: number;
  onClose: () => void;
  onNextChapter: () => void;
};

export function ChapterCompleteModal({
  visible,
  chapter,
  totalChapters,
  onClose,
  onNextChapter,
}: ChapterCompleteModalProps) {
  if (!visible) return null;

  const isLast = chapter >= totalChapters;

  return (
    <Modal visible animationType="slide" transparent onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop}>
          <View style={styles.card}>
            <View style={styles.header}>
              <View style={styles.iconWrap}>
                <CheckCircle2 size={32} color="#16a34a" strokeWidth={2.5} />
              </View>
              <Text style={styles.title}>Chapter complete</Text>
            </View>
            <Text style={styles.body}>
              You completed Daniel {chapter}. Keep going!
            </Text>
            <View style={styles.buttonRow}>
              {isLast ? (
                <Pressable style={styles.closeButton} onPress={onClose}>
                  <Text style={styles.buttonText}>Done</Text>
                </Pressable>
              ) : (
                <>
                  <Pressable style={styles.button} onPress={onNextChapter}>
                    <View style={styles.buttonIcon}>
                      <ArrowRight size={16} color="#ffffff" strokeWidth={2} />
                    </View>
                    <Text style={styles.buttonText}>Next Chapter</Text>
                  </Pressable>
                  <Pressable style={styles.closeButton} onPress={onClose}>
                    <Text style={styles.buttonText}>Done</Text>
                  </Pressable>
                </>
              )}
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(2,6,23,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: '#0f172a',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#334155',
    padding: 24,
    alignItems: 'center',
    width: '80%',
    maxWidth: 320,
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#16a34a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#f1f5f9',
    fontSize: 18,
    fontWeight: '700',
  },
  body: {
    color: '#cbd5e1',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 22,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#2563eb',
  },
  buttonIcon: {
    marginRight: 6,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  closeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#334155',
    backgroundColor: 'transparent',
  },
});
