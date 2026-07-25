import { LinearGradient } from 'expo-linear-gradient';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { banners } from '../data/banners';
import { festivals } from '../data/festivals';
import { useTheme } from '../state/ThemeContext';
import { radius, spacing } from '../theme';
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
  const { typography } = useTheme();
  const styles = useMemo(() => createStyles(), []);
  const cardWidth = Math.min(300, width - spacing.lg * 2 - 40);
  const upcomingFestival = useMemo(() => getUpcomingFestival(), []);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
      decelerationRate="fast"
      snapToInterval={cardWidth + spacing.md}
      snapToAlignment="start"
    >
      {upcomingFestival ? (
        <FestiveOfferBanner festival={upcomingFestival} width={cardWidth} />
      ) : null}
      {banners.map((banner) => (
        <LinearGradient
          key={banner.id}
          colors={banner.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.card, { width: cardWidth }]}
        >
          <Text style={styles.emoji}>{banner.emoji}</Text>
          <Text style={[typography.subheading, styles.title]}>{banner.title}</Text>
          <Text style={[typography.caption, styles.subtitle]}>{banner.subtitle}</Text>
        </LinearGradient>
      ))}
    </ScrollView>
  );
}

function createStyles() {
  return StyleSheet.create({
    row: {
      gap: spacing.md,
      paddingBottom: spacing.xs,
    },
    card: {
      height: 110,
      borderRadius: radius.xl,
      padding: spacing.lg,
      justifyContent: 'center',
      gap: spacing.xs,
      shadowColor: '#000',
      shadowOpacity: 0.12,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 4 },
      elevation: 4,
    },
    emoji: {
      fontSize: 26,
      marginBottom: spacing.xs,
    },
    title: {
      color: '#FFFFFF',
      fontWeight: '700',
    },
    subtitle: {
      color: 'rgba(255,255,255,0.82)',
    },
  });
}
