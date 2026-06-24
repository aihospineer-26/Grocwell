import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../components/Card';
import { ScreenHeader } from '../components/ScreenHeader';
import { RootStackParamList } from '../navigation/types';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Profile'>;

const fields = [
  { label: 'Name', value: 'Guest User' },
  { label: 'Email', value: 'guest@grocewell.app' },
  { label: 'Phone', value: '+91 98765 43210' },
];

export function ProfileScreen({ navigation }: Props) {
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Profile" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatarWrap}>
          <Text style={styles.avatarEmoji}>🙍</Text>
        </View>
        {fields.map((field) => (
          <Card key={field.label} style={styles.row}>
            <Text style={typography.caption}>{field.label}</Text>
            <Text style={typography.subheading}>{field.value}</Text>
          </Card>
        ))}
        <Text style={[typography.caption, styles.note]}>
          Sign-in and profile editing will be available once accounts are connected.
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
    avatarWrap: {
      alignItems: 'center',
      marginBottom: spacing.sm,
    },
    avatarEmoji: {
      fontSize: 56,
    },
    row: {
      gap: 4,
    },
    note: {
      textAlign: 'center',
      marginTop: spacing.md,
    },
  });
}
