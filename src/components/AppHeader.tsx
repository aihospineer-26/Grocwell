import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocation } from '../state/LocationContext';
import { useSidePanel } from '../state/SidePanelContext';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../theme';
import { LocationPickerModal } from './LocationPickerModal';

type AppHeaderProps = {
  title?: string;
  onBack?: () => void;
};

export function AppHeader({ title, onBack }: AppHeaderProps) {
  const { open } = useSidePanel();
  const { address } = useLocation();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [locationOpen, setLocationOpen] = useState(false);

  if (onBack) {
    return (
      <View style={styles.container}>
        <Pressable onPress={onBack} style={styles.backButton} hitSlop={8}>
          <Text style={styles.backIcon}>←</Text>
        </Pressable>
        <Text style={styles.titleText} numberOfLines={1}>{title}</Text>
        <View style={styles.backButton} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {title ? (
        <Text style={styles.titleText}>{title}</Text>
      ) : (
        <Pressable onPress={() => setLocationOpen(true)} hitSlop={8} style={styles.locationWrap}>
          <View style={styles.etaRow}>
            <Text style={styles.etaFlash}>⚡</Text>
            <Text style={styles.etaLabel}>Delivery in </Text>
            <Text style={styles.etaTime}>10 minutes</Text>
          </View>
          <View style={styles.locationRow}>
            <Text style={styles.pinIcon}>📍</Text>
            <Text style={styles.addressLabel} numberOfLines={1}>
              {address.label} ▾
            </Text>
          </View>
        </Pressable>
      )}

      <View style={styles.right}>
        <Pressable style={styles.menuButton} onPress={open} hitSlop={8}>
          <Text style={styles.menuIcon}>☰</Text>
        </Pressable>
      </View>

      <LocationPickerModal visible={locationOpen} onClose={() => setLocationOpen(false)} />
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.sm,
      paddingBottom: spacing.sm,
      backgroundColor: colors.primaryDark,
    },
    titleText: {
      fontSize: 20,
      fontWeight: '800',
      color: '#FFFFFF',
      flex: 1,
    },
    locationWrap: {
      flex: 1,
      marginRight: spacing.sm,
    },
    etaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 3,
      marginBottom: 3,
    },
    etaFlash: {
      fontSize: 12,
    },
    etaLabel: {
      fontSize: 12,
      color: 'rgba(255,255,255,0.82)',
      fontWeight: '500',
    },
    etaTime: {
      fontSize: 12,
      color: '#FCD535',
      fontWeight: '800',
    },
    locationRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 3,
    },
    pinIcon: {
      fontSize: 13,
    },
    addressLabel: {
      fontSize: 16,
      fontWeight: '700',
      color: '#FFFFFF',
      maxWidth: 220,
    },
    right: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    menuButton: {
      width: 36,
      height: 36,
      borderRadius: radius.full,
      backgroundColor: 'rgba(255,255,255,0.15)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    menuIcon: {
      fontSize: 18,
      color: '#FFFFFF',
    },
    backButton: {
      width: 36,
      height: 36,
      borderRadius: radius.full,
      backgroundColor: 'rgba(255,255,255,0.15)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    backIcon: {
      fontSize: 20,
      color: '#FFFFFF',
      fontWeight: '700',
      lineHeight: 24,
    },
  });
}
