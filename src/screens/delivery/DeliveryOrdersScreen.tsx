import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../../components/AppHeader';
import { useTheme } from '../../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../../theme';

type DeliveryStatus = 'pending' | 'picked_up' | 'delivered';

type DeliveryOrder = {
  id: string;
  customerName: string;
  address: string;
  items: number;
  earnings: number;
  distance: number;
  status: DeliveryStatus;
};

const MOCK_ORDERS: DeliveryOrder[] = [
  { id: 'ORD-1234', customerName: 'Ramesh Kumar', address: '42, Green Park, Sector 5, Delhi', items: 4, earnings: 52, distance: 2.1, status: 'pending' },
  { id: 'ORD-1235', customerName: 'Priya Singh', address: '18B, MG Road, Bangalore', items: 6, earnings: 68, distance: 1.4, status: 'picked_up' },
  { id: 'ORD-1230', customerName: 'Amit Joshi', address: '7, Nehru Colony, Pune', items: 2, earnings: 35, distance: 0.8, status: 'delivered' },
];

const STATUS_LABELS: Record<DeliveryStatus, string> = {
  pending: 'Pending Pickup',
  picked_up: 'Out for Delivery',
  delivered: 'Delivered',
};

const STATUS_COLORS: Record<DeliveryStatus, string> = {
  pending: '#F07A1C',
  picked_up: '#1A9E55',
  delivered: '#999',
};

export function DeliveryOrdersScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AppHeader title="My Deliveries" />
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {MOCK_ORDERS.map(order => (
          <View key={order.id} style={styles.card}>
            <View style={styles.cardTop}>
              <Text style={styles.orderId}>{order.id}</Text>
              <View style={[styles.statusBadge, { backgroundColor: STATUS_COLORS[order.status] + '22' }]}>
                <Text style={[styles.statusText, { color: STATUS_COLORS[order.status] }]}>
                  {STATUS_LABELS[order.status]}
                </Text>
              </View>
            </View>

            <Text style={styles.customerName}>{order.customerName}</Text>
            <Text style={styles.address} numberOfLines={1}>{order.address}</Text>

            <View style={styles.cardBottom}>
              <View style={styles.stat}>
                <Text style={styles.statValue}>{order.items}</Text>
                <Text style={styles.statLabel}>items</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Text style={styles.statValue}>{order.distance} km</Text>
                <Text style={styles.statLabel}>distance</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Text style={[styles.statValue, styles.earnings]}>₹{order.earnings}</Text>
                <Text style={styles.statLabel}>earnings</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    list: { padding: spacing.lg, gap: spacing.md },
    card: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      padding: spacing.lg,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
      elevation: 3,
      gap: spacing.xs,
    },
    cardTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: spacing.xs,
    },
    orderId: { fontSize: 12, fontWeight: '700', color: colors.textMuted },
    statusBadge: { paddingHorizontal: spacing.sm, paddingVertical: 3, borderRadius: radius.full },
    statusText: { fontSize: 11, fontWeight: '700' },
    customerName: { fontSize: 16, fontWeight: '700', color: colors.text },
    address: { fontSize: 13, color: colors.textMuted },
    cardBottom: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: spacing.sm,
      paddingTop: spacing.sm,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    stat: { flex: 1, alignItems: 'center', gap: 2 },
    statDivider: { width: 1, height: 28, backgroundColor: colors.border },
    statValue: { fontSize: 15, fontWeight: '800', color: colors.text },
    statLabel: { fontSize: 11, color: colors.textMuted },
    earnings: { color: '#1A9E55' },
  });
}
