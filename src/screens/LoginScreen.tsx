import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../components/Button';
import { RootStackParamList } from '../navigation/types';
import { useAuth } from '../state/AuthContext';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { sendMagicLink } = useAuth();
  const [email, setEmail] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSendLink = async () => {
    const trimmed = email.trim();
    if (!trimmed) {
      setError('Enter your email to continue.');
      return;
    }
    setError(null);
    setIsSending(true);
    const sendError = await sendMagicLink(trimmed);
    setIsSending(false);
    if (sendError) {
      setError(sendError);
      return;
    }
    navigation.navigate('CheckEmail', { email: trimmed });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.content}>
        <Text style={styles.emoji}>🥬</Text>
        <Text style={typography.heading}>Welcome back</Text>
        <Text style={[typography.body, styles.subtitle]}>
          Enter your email and we'll send you a sign-in link.
        </Text>

        <TextInput
          style={styles.input}
          placeholder="you@example.com"
          placeholderTextColor={colors.textMuted}
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Button
          label={isSending ? 'Sending...' : 'Send Sign-In Link'}
          onPress={handleSendLink}
          style={styles.button}
        />

        <Pressable onPress={() => navigation.navigate('SignUp')} hitSlop={8}>
          <Text style={styles.link}>Don't have an account? Sign Up</Text>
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
      marginBottom: spacing.md,
    },
    input: {
      backgroundColor: colors.surface,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.border,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      fontSize: 14,
      color: colors.text,
    },
    error: {
      color: colors.danger,
      fontSize: 13,
    },
    button: {
      marginTop: spacing.md,
    },
    link: {
      color: colors.primary,
      fontWeight: '600',
      textAlign: 'center',
      marginTop: spacing.lg,
    },
  });
}
