import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../components/Button';
import { RootStackParamList } from '../navigation/types';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderConfirmation'>;

export function OrderConfirmationScreen({ navigation }: Props) {
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.content}>
        <Text style={styles.emoji}>✅</Text>
        <Text style={typography.heading}>Order placed!</Text>
        <Text style={[typography.body, styles.subtitle]}>
          Your groceries are being packed and will arrive soon.
        </Text>
        <View style={styles.etaBadge}>
          <Text style={styles.etaText}>⚡ Arriving in 10–15 mins</Text>
        </View>
        <Text style={[typography.caption, styles.note]}>
          This is a mock confirmation — order tracking and real delivery will be added once the
          backend is connected.
        </Text>
      </View>

      <View style={styles.footer}>
        <Button
          label="Continue Shopping"
          onPress={() => navigation.navigate('MainTabs', { screen: 'Home' })}
        />
      </View>
    </SafeAreaView>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.xl,
      gap: spacing.sm,
    },
    emoji: {
      fontSize: 56,
      marginBottom: spacing.sm,
    },
    subtitle: {
      textAlign: 'center',
      color: colors.textMuted,
    },
    etaBadge: {
      backgroundColor: colors.primaryLight,
      borderRadius: 999,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.lg,
      marginTop: spacing.md,
    },
    etaText: {
      color: colors.primaryDark,
      fontWeight: '700',
    },
    note: {
      textAlign: 'center',
      marginTop: spacing.lg,
    },
    footer: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
    },
  });
}
