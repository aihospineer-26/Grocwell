import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../components/Card';
import { ScreenHeader } from '../components/ScreenHeader';
import { RootStackParamList } from '../navigation/types';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'CustomerSupport'>;

const options = [
  { id: 'call', emoji: '📞', label: 'Call Support', detail: '+91 1800 123 4567', action: () => Linking.openURL('tel:+9118001234567') },
  { id: 'email', emoji: '✉️', label: 'Email Us', detail: 'support@grocewell.app', action: () => Linking.openURL('mailto:support@grocewell.app') },
  { id: 'chat', emoji: '💬', label: 'Live Chat', detail: 'Coming soon', action: undefined },
];

export function CustomerSupportScreen({ navigation }: Props) {
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Customer Support" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        {options.map((option) => (
          <Pressable key={option.id} onPress={option.action} disabled={!option.action}>
            <Card style={styles.row}>
              <Text style={styles.emoji}>{option.emoji}</Text>
              <Text style={typography.subheading}>{option.label}</Text>
              <Text style={typography.caption}>{option.detail}</Text>
            </Card>
          </Pressable>
        ))}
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
    row: {
      gap: 2,
    },
    emoji: {
      fontSize: 22,
      marginBottom: spacing.xs,
    },
  });
}
