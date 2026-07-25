import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthHero } from '../components/AuthHero';
import { Button } from '../components/Button';
import { FormInput } from '../components/FormInput';
import { RootStackParamList } from '../navigation/types';
import { useAuth } from '../state/AuthContext';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginScreen({ navigation }: Props) {
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { sendMagicLink } = useAuth();
  const [email, setEmail] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSendLink = async () => {
    const trimmed = email.trim();
    if (!trimmed) {
      setEmailError('Enter your email to continue');
      return;
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      setEmailError('Enter a valid email address');
      return;
    }
    setEmailError(null);
    setFormError(null);
    setIsSending(true);
    const sendError = await sendMagicLink(trimmed);
    setIsSending(false);
    if (sendError) {
      setFormError(sendError);
      return;
    }
    navigation.navigate('CheckEmail', { email: trimmed });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <AuthHero title="Welcome back" subtitle="Sign in to continue your grocery run." />

          <FormInput
            label="Email address"
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              setEmailError(null);
            }}
            error={emailError ?? undefined}
          />

          {formError ? <Text style={styles.formError}>{formError}</Text> : null}

          <Button
            label="Send Sign-In Link"
            onPress={handleSendLink}
            loading={isSending}
            style={styles.button}
          />

          <Pressable onPress={() => navigation.navigate('SignUp')} hitSlop={8} style={styles.linkWrap}>
            <Text style={typography.body}>
              Don't have an account? <Text style={styles.linkAccent}>Sign Up</Text>
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    flex: {
      flex: 1,
    },
    content: {
      flexGrow: 1,
      justifyContent: 'center',
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.xxl,
      gap: spacing.md,
    },
    formError: {
      color: colors.danger,
      fontSize: 13,
      textAlign: 'center',
    },
    button: {
      marginTop: spacing.sm,
    },
    linkWrap: {
      marginTop: spacing.lg,
      alignItems: 'center',
    },
    linkAccent: {
      color: colors.primary,
      fontWeight: '700',
    },
  });
}
