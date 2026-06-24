import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { banners } from '../data/banners';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../theme';

export function PromoBanner() {
  const { width } = useWindowDimensions();
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const cardWidth = Math.min(280, width - spacing.lg * 2 - 40);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
      pagingEnabled
    >
      {banners.map((banner) => (
        <View
          key={banner.id}
          style={[styles.card, { backgroundColor: banner.background, width: cardWidth }]}
        >
          <Text style={typography.subheading}>{banner.title}</Text>
          <Text style={[typography.caption, styles.subtitle]}>{banner.subtitle}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    row: {
      gap: spacing.md,
    },
    card: {
      height: 90,
      borderRadius: radius.lg,
      padding: spacing.lg,
      justifyContent: 'center',
      gap: spacing.xs,
    },
    subtitle: {
      color: colors.textMuted,
    },
  });
}
