import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../../components/AppHeader';
import { useAuth } from '../../state/AuthContext';
import { useDeliveryMode } from '../../state/DeliveryModeContext';
import { useUserProfile } from '../../state/UserProfileContext';
import { useTheme } from '../../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../../theme';

export function DeliveryAccountScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { profile } = useUserProfile();
  const { toggleDeliveryMode } = useDeliveryMode();
  const { signOut } = useAuth();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AppHeader title="My Account" />
      <View style={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{profile.name.charAt(0)}</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{profile.name}</Text>
            <Text style={styles.profileEmail}>{profile.email}</Text>
            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>🚴 Delivery Partner</Text>
            </View>
          </View>
        </View>

        <Pressable style={styles.switchButton} onPress={toggleDeliveryMode}>
          <Text style={styles.switchIcon}>🏠</Text>
          <Text style={styles.switchLabel}>Switch to Customer Mode</Text>
          <Text style={styles.switchArrow}>›</Text>
        </Pressable>

        <Pressable style={styles.signOutButton} onPress={signOut}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { padding: spacing.lg, gap: spacing.md },
    profileCard: {
      backgroundColor: colors.surface,
      borderRadius: radius.xl,
      padding: spacing.xl,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.lg,
    },
    avatar: {
      width: 60,
      height: 60,
      borderRadius: radius.full,
      backgroundColor: '#F07A1C',
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatarText: { fontSize: 26, fontWeight: '800', color: '#FFFFFF' },
    profileInfo: { flex: 1, gap: 4 },
    profileName: { fontSize: 18, fontWeight: '800', color: colors.text },
    profileEmail: { fontSize: 13, color: colors.textMuted },
    roleBadge: {
      alignSelf: 'flex-start',
      backgroundColor: '#F07A1C22',
      paddingHorizontal: spacing.sm,
      paddingVertical: 3,
      borderRadius: radius.full,
      marginTop: 4,
    },
    roleText: { fontSize: 12, fontWeight: '700', color: '#F07A1C' },
    switchButton: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      padding: spacing.lg,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
    },
    switchIcon: { fontSize: 20 },
    switchLabel: { flex: 1, fontSize: 15, fontWeight: '600', color: colors.text },
    switchArrow: { fontSize: 22, color: colors.textMuted },
    signOutButton: {
      alignItems: 'center',
      paddingVertical: spacing.lg,
      marginTop: spacing.md,
    },
    signOutText: { fontSize: 15, fontWeight: '600', color: colors.danger },
  });
}
