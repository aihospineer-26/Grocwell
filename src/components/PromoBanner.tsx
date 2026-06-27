import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { banners } from '../data/banners';
import { festivals } from '../data/festivals';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../theme';
import { FestiveOfferBanner } from './FestiveOfferBanner';

const FESTIVAL_WINDOW_DAYS = 21;

function getUpcomingFestival() {
  const now = Date.now();
  const windowMs = FESTIVAL_WINDOW_DAYS * 24 * 60 * 60 * 1000;
  return festivals.find((festival) => {
    const diff = new Date(`${festival.date}T00:00:00`).getTime() - now;
    return diff >= 0 && diff <= windowMs;
  });
}

export function PromoBanner() {
  const { width } = useWindowDimensions();
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const cardWidth = Math.min(280, width - spacing.lg * 2 - 40);
  const upcomingFestival = useMemo(() => getUpcomingFestival(), []);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
      pagingEnabled
    >
      {upcomingFestival ? (
        <FestiveOfferBanner festival={upcomingFestival} width={cardWidth} />
      ) : null}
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
