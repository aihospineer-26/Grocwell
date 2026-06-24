import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../components/Card';
import { ScreenHeader } from '../components/ScreenHeader';
import { RootStackParamList } from '../navigation/types';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Payments'>;

const methods = [
  { id: 'upi', emoji: '📱', label: 'UPI', detail: 'guest@upi' },
  { id: 'card', emoji: '💳', label: 'Card', detail: '•••• •••• •••• 4821' },
  { id: 'cod', emoji: '💵', label: 'Cash on Delivery', detail: 'Pay when it arrives' },
];

export function PaymentsScreen({ navigation }: Props) {
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Payment Methods" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        {methods.map((method) => (
          <Card key={method.id} style={styles.card}>
            <Text style={styles.emoji}>{method.emoji}</Text>
            <Text style={typography.subheading}>{method.label}</Text>
            <Text style={typography.caption}>{method.detail}</Text>
          </Card>
        ))}
        <Text style={[typography.caption, styles.note]}>
          Adding new payment methods will be available once checkout is connected to a backend.
        </Text>
      </ScrollView>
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
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.xl,
      gap: spacing.md,
    },
    card: {
      gap: 2,
    },
    emoji: {
      fontSize: 22,
      marginBottom: spacing.xs,
    },
    note: {
      textAlign: 'center',
      marginTop: spacing.md,
    },
  });
}
