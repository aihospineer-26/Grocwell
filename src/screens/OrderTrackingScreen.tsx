import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../components/AppHeader';
import { ScreenContainer } from '../components/ScreenContainer';
import { RootStackParamList } from '../navigation/types';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderTracking'>;

const STEPS = [
  { id: 'confirmed', label: 'Order Confirmed', sub: 'We received your order', icon: '✅' },
  { id: 'picking', label: 'Picking Fresh Items', sub: 'Handpicking the freshest for you', icon: '🥬' },
  { id: 'delivery', label: 'Out for Delivery', sub: 'Your rider is on the way!', icon: '🛵' },
  { id: 'delivered', label: 'Delivered', sub: 'Enjoy your fresh groceries!', icon: '🏠' },
];

const STATUS_TO_STEP: Record<string, number> = {
  Processing: 1,
  'Out for Delivery': 2,
  Delivered: 3,
};

const MOCK_RIDER = { name: 'Rajan Kumar', rating: 4.9, vehicle: 'UP81 XY 4402' };

export function OrderTrackingScreen({ navigation, route }: Props) {
  const { orderId, status } = route.params;
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const initialStep = STATUS_TO_STEP[status] ?? 0;
  const [currentStep, setCurrentStep] = useState(initialStep);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const isDelivered = currentStep >= STEPS.length - 1;
  const isLive = status === 'Processing' || status === 'Out for Delivery';

  /* Auto-advance for live orders */
  useEffect(() => {
    if (!isLive || isDelivered) return;
    const timers = [
      setTimeout(() => setCurrentStep(s => Math.min(s + 1, STEPS.length - 1)), 8000),
      setTimeout(() => setCurrentStep(s => Math.min(s + 1, STEPS.length - 1)), 20000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [isLive, isDelivered]);

  /* Pulse on active dot */
  useEffect(() => {
    if (isDelivered) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.35, duration: 650, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 650, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [currentStep, isDelivered, pulseAnim]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AppHeader title={`Order #${orderId}`} onBack={() => navigation.goBack()} />

      <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Live badge */}
        {isLive && !isDelivered ? (
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>Live Tracking</Text>
          </View>
        ) : null}

        {/* Rider card — show when out for delivery */}
        {currentStep >= 2 && !isDelivered ? (
          <View style={styles.riderCard}>
            <View style={styles.riderAvatar}>
              <Text style={styles.riderInitial}>{MOCK_RIDER.name.charAt(0)}</Text>
            </View>
            <View style={styles.riderInfo}>
              <Text style={styles.riderName}>{MOCK_RIDER.name}</Text>
              <View style={styles.riderMeta}>
                <Text style={styles.riderDetail}>⭐ {MOCK_RIDER.rating}</Text>
                <Text style={styles.riderDot}>·</Text>
                <Text style={styles.riderDetail}>{MOCK_RIDER.vehicle}</Text>
              </View>
            </View>
            <Pressable style={styles.riderBtn} hitSlop={8}>
              <Text style={styles.riderBtnIcon}>📞</Text>
            </Pressable>
            <Pressable style={styles.riderBtn} hitSlop={8}>
              <Text style={styles.riderBtnIcon}>💬</Text>
            </Pressable>
          </View>
        ) : null}

        {/* Step tracker */}
        <View style={styles.trackerCard}>
          {STEPS.map((step, idx) => {
            const done = idx < currentStep;
            const active = idx === currentStep;
            const pending = idx > currentStep;

            return (
              <View key={step.id} style={styles.stepRow}>
                <View style={styles.stepLeft}>
                  {idx > 0 ? (
                    <View style={[styles.connector, done || active ? styles.connectorDone : styles.connectorPending]} />
                  ) : (
                    <View style={styles.connectorSpacer} />
                  )}

                  {active && !isDelivered ? (
                    <Animated.View style={[styles.dot, styles.dotActive, { transform: [{ scale: pulseAnim }] }]}>
                      <View style={styles.dotActiveFill} />
                    </Animated.View>
                  ) : done || isDelivered ? (
                    <View style={[styles.dot, styles.dotDone]}>
                      <Text style={styles.dotCheck}>✓</Text>
                    </View>
                  ) : (
                    <View style={[styles.dot, styles.dotPending]} />
                  )}

                  {idx < STEPS.length - 1 ? (
                    <View style={[styles.connector, done ? styles.connectorDone : styles.connectorPending]} />
                  ) : (
                    <View style={styles.connectorSpacer} />
                  )}
                </View>

                <View style={styles.stepText}>
                  <Text style={[
                    styles.stepLabel,
                    (done || active) && styles.stepLabelActive,
                    pending && styles.stepLabelPending,
                  ]}>
                    {step.label}
                  </Text>
                  {(done || active) ? <Text style={styles.stepSub}>{step.sub}</Text> : null}
                </View>
              </View>
            );
          })}
        </View>

        {/* ETA or celebration */}
        {isDelivered ? (
          <View style={styles.celebCard}>
            <Text style={styles.celebEmoji}>🎉</Text>
            <Text style={styles.celebTitle}>Delivered!</Text>
            <Text style={styles.celebSub}>Hope you enjoy your fresh groceries.</Text>
          </View>
        ) : (
          <View style={styles.etaCard}>
            <Text style={styles.etaIcon}>⚡</Text>
            <View>
              <Text style={styles.etaLabel}>Estimated Arrival</Text>
              <Text style={styles.etaTime}>10 – 15 minutes</Text>
            </View>
          </View>
        )}

        {/* Order meta */}
        <View style={styles.metaCard}>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Order ID</Text>
            <Text style={styles.metaValue}>#{orderId}</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Status</Text>
            <Text style={styles.metaValue}>{STEPS[currentStep].label}</Text>
          </View>
        </View>

      </ScrollView>
      </ScreenContainer>
    </SafeAreaView>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxl },

    liveBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      alignSelf: 'flex-start',
      backgroundColor: '#E0F7EB',
      borderRadius: radius.full,
      paddingHorizontal: spacing.md,
      paddingVertical: 5,
    },
    liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#1A9E55' },
    liveText: { fontSize: 12, fontWeight: '700', color: '#1A9E55' },

    riderCard: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
    },
    riderAvatar: {
      width: 44, height: 44, borderRadius: 22,
      backgroundColor: colors.primaryDark,
      alignItems: 'center', justifyContent: 'center',
    },
    riderInitial: { fontSize: 18, fontWeight: '800', color: '#FFFFFF' },
    riderInfo: { flex: 1, gap: 2 },
    riderName: { fontSize: 15, fontWeight: '700', color: colors.text },
    riderMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    riderDetail: { fontSize: 12, color: colors.textMuted },
    riderDot: { fontSize: 12, color: colors.textMuted },
    riderBtn: {
      width: 38, height: 38, borderRadius: 19,
      backgroundColor: colors.primaryLight,
      alignItems: 'center', justifyContent: 'center',
    },
    riderBtnIcon: { fontSize: 17 },

    trackerCard: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: spacing.lg,
    },
    stepRow: { flexDirection: 'row', alignItems: 'stretch', minHeight: 52 },
    stepLeft: { width: 28, alignItems: 'center', marginRight: spacing.md },
    connector: { flex: 1, width: 2, minHeight: 10 },
    connectorDone: { backgroundColor: colors.primary },
    connectorPending: { backgroundColor: colors.border },
    connectorSpacer: { flex: 1, minHeight: 6 },
    dot: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
    dotDone: { backgroundColor: colors.primary },
    dotCheck: { color: '#FFFFFF', fontSize: 12, fontWeight: '900' },
    dotActive: { backgroundColor: 'rgba(26,158,85,0.2)', borderWidth: 2, borderColor: colors.primary },
    dotActiveFill: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
    dotPending: { backgroundColor: colors.surfaceMuted, borderWidth: 2, borderColor: colors.border },
    stepText: { flex: 1, justifyContent: 'center', paddingVertical: 6 },
    stepLabel: { fontSize: 14, fontWeight: '700', color: colors.text },
    stepLabelActive: { color: colors.primary },
    stepLabelPending: { color: colors.textMuted, fontWeight: '500' },
    stepSub: { fontSize: 12, color: colors.textMuted, marginTop: 1 },

    etaCard: {
      backgroundColor: colors.primaryLight,
      borderRadius: radius.md,
      padding: spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
    },
    etaIcon: { fontSize: 22 },
    etaLabel: { fontSize: 11, color: colors.primary, fontWeight: '500' },
    etaTime: { fontSize: 16, fontWeight: '800', color: colors.primaryDark },

    celebCard: {
      backgroundColor: colors.primaryLight,
      borderRadius: radius.lg,
      padding: spacing.xl,
      alignItems: 'center',
      gap: spacing.xs,
    },
    celebEmoji: { fontSize: 42, marginBottom: spacing.xs },
    celebTitle: { fontSize: 22, fontWeight: '900', color: colors.primaryDark },
    celebSub: { fontSize: 13, color: colors.primary, textAlign: 'center' },

    metaCard: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: spacing.md,
      gap: spacing.sm,
    },
    metaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    metaLabel: { fontSize: 13, color: colors.textMuted },
    metaValue: { fontSize: 13, fontWeight: '700', color: colors.text },
  });
}
