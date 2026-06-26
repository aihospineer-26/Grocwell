import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../components/AppHeader';
import { Card } from '../components/Card';
import { MainTabParamList, RootStackParamList } from '../navigation/types';
import { useAuth } from '../state/AuthContext';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, spacing } from '../theme';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Account'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function AccountScreen({ navigation }: Props) {
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { session } = useAuth();

  const menuItems = [
    { id: 'profile', label: 'Profile', emoji: '🙍', onPress: () => navigation.navigate('Profile') },
    { id: 'orders', label: 'My Orders', emoji: '📦', onPress: () => navigation.navigate('Orders') },
    { id: 'addresses', label: 'Saved Addresses', emoji: '📍', onPress: () => navigation.navigate('Addresses') },
    { id: 'payments', label: 'Payment Methods', emoji: '💳', onPress: () => navigation.navigate('Payments') },
    { id: 'help', label: 'Help & Support', emoji: '💬', onPress: () => navigation.navigate('CustomerSupport') },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AppHeader title="Account" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[typography.body, styles.note]}>Signed in as {session?.user.email}</Text>
        {menuItems.map((item) => (
          <Pressable key={item.id} onPress={item.onPress}>
            <Card style={styles.menuItem}>
              <Text style={styles.emoji}>{item.emoji}</Text>
              <Text style={typography.subheading}>{item.label}</Text>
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
    note: {
      color: colors.textMuted,
      marginBottom: spacing.sm,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
    },
    emoji: {
      fontSize: 22,
    },
  });
}
