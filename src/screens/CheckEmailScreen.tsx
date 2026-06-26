import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RootStackParamList } from '../navigation/types';
import { useAuth } from '../state/AuthContext';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'CheckEmail'>;

export function CheckEmailScreen({ route, navigation }: Props) {
  const { email } = route.params;
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { sendMagicLink } = useAuth();
  const [resendMessage, setResendMessage] = useState<string | null>(null);

  const handleResend = async () => {
    setResendMessage(null);
    const error = await sendMagicLink(email);
    setResendMessage(error ?? 'Link resent — check your email.');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.content}>
        <Text style={styles.emoji}>📩</Text>
        <Text style={typography.heading}>Check your email</Text>
        <Text style={[typography.body, styles.subtitle]}>
          We sent a sign-in link to {email}. Tap it on this device to continue — this screen
          will switch automatically once you're signed in.
        </Text>

        {resendMessage ? <Text style={styles.message}>{resendMessage}</Text> : null}

        <Pressable onPress={handleResend} hitSlop={8}>
          <Text style={styles.link}>Resend link</Text>
        </Pressable>

        <Pressable onPress={() => navigation.navigate('Login')} hitSlop={8}>
          <Text style={styles.back}>← Back to Sign In</Text>
        </Pressable>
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
      justifyContent: 'center',
      paddingHorizontal: spacing.xl,
      gap: spacing.sm,
    },
    emoji: {
      fontSize: 48,
      textAlign: 'center',
      marginBottom: spacing.sm,
    },
    subtitle: {
      color: colors.textMuted,
      textAlign: 'center',
    },
    message: {
      color: colors.success,
      fontSize: 13,
      textAlign: 'center',
      marginTop: spacing.sm,
    },
    link: {
      color: colors.primary,
      fontWeight: '600',
      textAlign: 'center',
      marginTop: spacing.lg,
    },
    back: {
      color: colors.textMuted,
      fontWeight: '600',
      textAlign: 'center',
      marginTop: spacing.md,
    },
  });
}
