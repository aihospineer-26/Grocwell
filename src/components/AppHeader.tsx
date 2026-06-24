import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocation } from '../state/LocationContext';
import { useSidePanel } from '../state/SidePanelContext';
import { colors, radius, spacing, typography } from '../theme';
import { LocationPickerModal } from './LocationPickerModal';

type AppHeaderProps = {
  title?: string;
};

export function AppHeader({ title }: AppHeaderProps) {
  const { open } = useSidePanel();
  const { address } = useLocation();
  const [locationOpen, setLocationOpen] = useState(false);

  return (
    <View style={styles.container}>
      {title ? (
        <Text style={typography.heading}>{title}</Text>
      ) : (
        <Pressable onPress={() => setLocationOpen(true)} hitSlop={8}>
          <Text style={typography.caption}>Delivering to ▾</Text>
          <Text style={typography.subheading}>{address.label}</Text>
        </Pressable>
      )}

      <View style={styles.right}>
        {!title ? (
          <View style={styles.etaBadge}>
            <Text style={styles.etaText}>⚡ 10 mins</Text>
          </View>
        ) : null}
        <Pressable style={styles.menuButton} onPress={open} hitSlop={8}>
          <Text style={styles.menuIcon}>☰</Text>
        </Pressable>
      </View>

      <LocationPickerModal visible={locationOpen} onClose={() => setLocationOpen(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  etaBadge: {
    backgroundColor: colors.primaryLight,
    borderRadius: radius.full,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  etaText: {
    color: colors.primaryDark,
    fontWeight: '700',
    fontSize: 12,
  },
  menuButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIcon: {
    fontSize: 18,
    color: colors.text,
  },
});
