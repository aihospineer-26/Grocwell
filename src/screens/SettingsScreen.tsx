import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../components/Card';
import { ScreenHeader } from '../components/ScreenHeader';
import { RootStackParamList } from '../navigation/types';
import { colors, spacing, typography } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

export function SettingsScreen({ navigation }: Props) {
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [promotions, setPromotions] = useState(false);
  const [locationAccess, setLocationAccess] = useState(true);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Settings" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.row}>
          <Text style={typography.subheading}>Order Updates</Text>
          <Switch value={orderUpdates} onValueChange={setOrderUpdates} trackColor={{ true: colors.primary }} />
        </Card>
        <Card style={styles.row}>
          <Text style={typography.subheading}>Promotions & Offers</Text>
          <Switch value={promotions} onValueChange={setPromotions} trackColor={{ true: colors.primary }} />
        </Card>
        <Card style={styles.row}>
          <Text style={typography.subheading}>Location Access</Text>
          <Switch value={locationAccess} onValueChange={setLocationAccess} trackColor={{ true: colors.primary }} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
