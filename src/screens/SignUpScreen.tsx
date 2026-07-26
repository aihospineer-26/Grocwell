import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../components/Button';
import { FormInput } from '../components/FormInput';
import { RootStackParamList } from '../navigation/types';
import { useAuth } from '../state/AuthContext';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'SignUp'>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ci(filename: string) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=200`;
}

const TILE_IMAGES = [
  ci('Mango-Whole-and-Split.jpg'),
  ci('Avocado.jpg'),
  ci('Banana-Whole-and-Split.jpg'),
  ci('Strawberry Fraise.jpg'),
  ci('Pineapple and cross section.jpg'),
  ci('Watermelon seedless.jpg'),
  ci('Blueberries.jpg'),
  ci('Kiwi TK1.jpg'),
  ci('Anchochilipowder.JPG'),
  ci('Potato-Chips.jpg'),
  ci('Basmati Rice.jpg'),
  ci('Orange juice 1 edit1.jpg'),
  ci('Dg milk containers.jpg'),
  ci('Vegan Nine Grain Whole Wheat Bread.jpg'),
  ci('Chicken egg 2009-06-04.jpg'),
  ci('Tomato je.jpg'),
];

export function SignUpScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const styles = useMemo(() => createStyles(colors, width), [colors, width]);
  const { sendMagicLink } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(32)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 480, delay: 80, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, speed: 11, bounciness: 3, delay: 80, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleCreateAccount = async () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    let hasError = false;
    if (!trimmedName) { setNameError('Enter your name'); hasError = true; }
    if (!trimmedEmail) { setEmailError('Enter your email to continue'); hasError = true; }
    else if (!EMAIL_REGEX.test(trimmedEmail)) { setEmailError('Enter a valid email address'); hasError = true; }
    if (hasError) return;
    setFormError(null);
    setIsSending(true);
    const sendError = await sendMagicLink(trimmedEmail, trimmedName);
    setIsSending(false);
    if (sendError) { setFormError(sendError); return; }
    navigation.navigate('CheckEmail', { email: trimmedEmail });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

          {/* Product mosaic */}
          <View style={styles.mosaic}>
            {TILE_IMAGES.map((uri, i) => (
              <View key={i} style={styles.tile}>
                <Image source={{ uri }} style={styles.tileImage} resizeMode="cover" />
              </View>
            ))}
            <LinearGradient
              colors={['transparent', colors.background]}
              style={styles.mosaicFade}
              pointerEvents="none"
            />
          </View>

          {/* Brand */}
          <Animated.View style={[styles.brand, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
            <View style={styles.logoMark}>
              <Text style={styles.logoEmoji}>🛒</Text>
            </View>
            <Text style={styles.brandName}>Join Grocewell</Text>
            <Text style={styles.brandSub}>Fresh groceries at your doorstep</Text>
          </Animated.View>

          {/* Form */}
          <Animated.View style={[styles.form, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
            <Text style={styles.formHeading}>Create your account</Text>

            <FormInput
              label="Full name"
              placeholder="Your name"
              value={name}
              onChangeText={(t) => { setName(t); setNameError(null); }}
              error={nameError ?? undefined}
            />

            <FormInput
              label="Email address"
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={(t) => { setEmail(t); setEmailError(null); }}
              error={emailError ?? undefined}
            />

            {formError ? <Text style={styles.formError}>{formError}</Text> : null}

            <Button label="Create Account" onPress={handleCreateAccount} loading={isSending} />

            <Pressable onPress={() => navigation.navigate('Login')} hitSlop={8} style={styles.link}>
              <Text style={styles.linkText}>
                Already have an account?{' '}
                <Text style={styles.linkAccent}>Sign In</Text>
              </Text>
            </Pressable>
          </Animated.View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const NUM_COLS = 4;
const TILE_GAP = 7;
const MOSAIC_PAD = spacing.sm;

function createStyles(colors: ColorPalette, screenWidth: number) {
  const tileSize = (screenWidth - MOSAIC_PAD * 2 - TILE_GAP * (NUM_COLS - 1)) / NUM_COLS;

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    flex: { flex: 1 },
    scroll: { flexGrow: 1 },

    mosaic: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: TILE_GAP,
      paddingHorizontal: MOSAIC_PAD,
      paddingTop: MOSAIC_PAD,
    },
    tile: {
      width: tileSize,
      height: tileSize,
      borderRadius: radius.lg,
      backgroundColor: colors.primaryLight,
      overflow: 'hidden',
    },
    tileImage: {
      width: '100%',
      height: '100%',
    },
    mosaicFade: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: tileSize * 1.1,
    },

    brand: {
      alignItems: 'center',
      paddingTop: spacing.xl,
      paddingBottom: spacing.lg,
      gap: 6,
    },
    logoMark: {
      width: 54,
      height: 54,
      borderRadius: radius.full,
      backgroundColor: colors.accent,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.xs,
    },
    logoEmoji: {
      fontSize: 24,
    },
    brandName: {
      fontSize: 26,
      fontWeight: '800',
      color: colors.text,
      letterSpacing: 0.1,
    },
    brandSub: {
      fontSize: 13,
      color: colors.textMuted,
    },

    form: {
      paddingHorizontal: spacing.xl,
      paddingBottom: spacing.xxl,
      gap: spacing.md,
    },
    formHeading: {
      fontSize: 16,
      fontWeight: '700',
      color: colors.text,
      marginBottom: spacing.xs,
    },
    formError: {
      color: colors.danger,
      fontSize: 13,
      textAlign: 'center',
    },
    link: {
      alignItems: 'center',
      paddingTop: spacing.xs,
    },
    linkText: {
      fontSize: 14,
      color: colors.textMuted,
    },
    linkAccent: {
      color: colors.primary,
      fontWeight: '700',
    },
  });
}
