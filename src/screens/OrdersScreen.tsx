import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../components/AppHeader';
import { Order } from '../data/orders';
import { RootStackParamList } from '../navigation/types';
import { fetchOrders } from '../services/orders';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Orders'>;

const STATUS_CONFIG: Record<string, { bg: string; text: string; icon: string }> = {
  Delivered: { bg: '#E0F7EB', text: '#0D7A3E', icon: '✅' },
  Cancelled: { bg: '#FEE2E2', text: '#DC2626', icon: '✕' },
  'Out for Delivery': { bg: '#FEF3C7', text: '#D97706', icon: '🛵' },
  Processing: { bg: '#EFF6FF', text: '#2563EB', icon: '⏳' },
};

export function OrdersScreen({ navigation }: Props) {
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback((mode: 'initial' | 'refresh' = 'initial') => {
    if (mode === 'refresh') setIsRefreshing(true);
    else setIsLoading(true);
    setError(null);
    fetchOrders()
      .then(setOrders)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load orders'))
      .finally(() => {
        setIsLoading(false);
        setIsRefreshing(false);
      });
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AppHeader title="My Orders" onBack={() => navigation.goBack()} />
      {isLoading ? (
        <View style={styles.centered}>
          <ActivityIndicator color={colors.primary} size="large" />
        </View>
      ) : error ? (
        <View style={styles.centered}>
          <Text style={styles.centeredEmoji}>⚠️</Text>
          <Text style={[typography.body, { textAlign: 'center', marginTop: spacing.sm }]}>
            Couldn't load your orders.
          </Text>
          <Text style={[typography.caption, { textAlign: 'center', marginTop: spacing.xs, color: colors.textMuted }]}>
            Check your connection and try again.
          </Text>
          <Pressable style={styles.emptyBtn} onPress={() => load()}>
            <Text style={styles.emptyBtnText}>Retry</Text>
          </Pressable>
        </View>
      ) : orders.length === 0 ? (
        <View style={styles.centered}>
          <Text style={styles.centeredEmoji}>🛍️</Text>
          <Text style={[typography.subheading, { marginTop: spacing.sm, fontSize: 20 }]}>No orders yet</Text>
          <Text style={[typography.body, { color: colors.textMuted, marginTop: spacing.xs, textAlign: 'center', lineHeight: 20 }]}>
            Your first order is one tap away. Fresh groceries in 10 minutes.
          </Text>
          <Pressable
            style={styles.emptyBtn}
            onPress={() => navigation.navigate('MainTabs', { screen: 'Home' })}
          >
            <Text style={styles.emptyBtnText}>Start Shopping</Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.content}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={() => load('refresh')}
              tintColor={colors.primary}
              colors={[colors.primary]}
            />
          }
        >
          {orders.map((order) => {
            const cfg = STATUS_CONFIG[order.status] ?? STATUS_CONFIG.Processing;
            return (
              <Pressable
                key={order.id}
                style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
                onPress={() => navigation.navigate('OrderTracking', { orderId: order.id, status: order.status })}
              >
                <View style={styles.cardTop}>
                  <View style={styles.orderIdWrap}>
                    <Text style={styles.orderId}>#{order.id}</Text>
                    <Text style={styles.orderDate}>{order.date}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: cfg.bg }]}>
                    <Text style={styles.statusIcon}>{cfg.icon}</Text>
                    <Text style={[styles.statusText, { color: cfg.text }]}>{order.status}</Text>
                  </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.cardBottom}>
                  <View style={styles.itemsRow}>
                    <Text style={styles.itemsIcon}>🛍️</Text>
                    <Text style={styles.itemsText}>{order.itemCount} item{order.itemCount !== 1 ? 's' : ''}</Text>
                  </View>
                  <Text style={styles.total}>₹{order.total}</Text>
                  <Text style={styles.viewLink}>View details ›</Text>
                </View>
              </Pressable>
            );
          })}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    centered: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.xl,
    },
    centeredEmoji: {
      fontSize: 64,
    },
    emptyBtn: {
      marginTop: spacing.md,
      backgroundColor: colors.primary,
      borderRadius: radius.full,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.xl,
    },
    emptyBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
    content: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.md,
      paddingBottom: spacing.xl,
      gap: spacing.md,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: spacing.md,
      shadowColor: '#000',
      shadowOpacity: 0.05,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 2 },
      elevation: 2,
    },
    cardPressed: {
      opacity: 0.85,
    },
    cardTop: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      marginBottom: spacing.sm,
    },
    orderIdWrap: {
      gap: 2,
    },
    orderId: {
      fontSize: 15,
      fontWeight: '800',
      color: colors.text,
    },
    orderDate: {
      fontSize: 12,
      color: colors.textMuted,
    },
    statusBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      borderRadius: radius.full,
      paddingHorizontal: spacing.sm,
      paddingVertical: 4,
    },
    statusIcon: {
      fontSize: 12,
    },
    statusText: {
      fontSize: 12,
      fontWeight: '700',
    },
    divider: {
      height: 1,
      backgroundColor: colors.border,
      marginBottom: spacing.sm,
    },
    cardBottom: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    itemsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      flex: 1,
    },
    itemsIcon: {
      fontSize: 14,
    },
    itemsText: {
      fontSize: 13,
      color: colors.textMuted,
    },
    total: {
      fontSize: 16,
      fontWeight: '800',
      color: colors.text,
    },
    viewLink: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.primary,
    },
  });
}
