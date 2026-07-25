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

type Props = NativeStackScreenProps<RootStackParamList, 'SignUp'>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignUpScreen({ navigation }: Props) {
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { sendMagicLink } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleCreateAccount = async () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    let hasError = false;

    if (!trimmedName) {
      setNameError('Enter your name');
      hasError = true;
    }
    if (!trimmedEmail) {
      setEmailError('Enter your email to continue');
      hasError = true;
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      setEmailError('Enter a valid email address');
      hasError = true;
    }
    if (hasError) return;

    setFormError(null);
    setIsSending(true);
    const sendError = await sendMagicLink(trimmedEmail, trimmedName);
    setIsSending(false);
    if (sendError) {
      setFormError(sendError);
      return;
    }
    navigation.navigate('CheckEmail', { email: trimmedEmail });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <AuthHero
            emoji="🛒"
            title="Create your account"
            subtitle="No password needed — we'll email you a sign-in link."
          />

          <FormInput
            label="Full name"
            placeholder="Your name"
            value={name}
            onChangeText={(text) => {
              setName(text);
              setNameError(null);
            }}
            error={nameError ?? undefined}
          />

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
            label="Create Account"
            onPress={handleCreateAccount}
            loading={isSending}
            style={styles.button}
          />

          <Pressable onPress={() => navigation.navigate('Login')} hitSlop={8} style={styles.linkWrap}>
            <Text style={typography.body}>
              Already have an account? <Text style={styles.linkAccent}>Sign In</Text>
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
