import React, { useMemo } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { addresses } from '../data/addresses';
import { useLocation } from '../state/LocationContext';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../theme';

type Props = {
  visible: boolean;
  onClose: () => void;
};

export function LocationPickerModal({ visible, onClose }: Props) {
  const { address, setAddress } = useLocation();
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
          <Text style={[typography.heading, styles.title]}>Deliver to</Text>
          {addresses.map((item) => (
            <Pressable
              key={item.id}
              style={[styles.item, item.id === address.id && styles.itemActive]}
              onPress={() => {
                setAddress(item);
                onClose();
              }}
            >
              <Text style={typography.subheading}>{item.label}</Text>
              <Text style={typography.caption}>{item.line}</Text>
            </Pressable>
          ))}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    backdrop: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.3)',
      justifyContent: 'flex-end',
    },
    sheet: {
      backgroundColor: colors.surface,
      borderTopLeftRadius: radius.xl,
      borderTopRightRadius: radius.xl,
      padding: spacing.lg,
      gap: spacing.sm,
    },
    title: {
      marginBottom: spacing.sm,
    },
    item: {
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.md,
      borderRadius: radius.md,
      gap: 2,
    },
    itemActive: {
      backgroundColor: colors.primaryLight,
    },
  });
}
