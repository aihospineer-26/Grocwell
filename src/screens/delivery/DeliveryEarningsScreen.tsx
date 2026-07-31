import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../../components/AppHeader';
import { useTheme } from '../../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../../theme';

const TODAY_STATS = { earned: 155, orders: 3, km: 4.3 };

const COMPLETED_ORDERS = [
  { id: 'ORD-1229', customerName: 'Sunita Verma', earnings: 45, time: '9:42 AM' },
  { id: 'ORD-1228', customerName: 'Karan Mehta', earnings: 58, time: '11:15 AM' },
  { id: 'ORD-1227', customerName: 'Deepa Nair', earnings: 52, time: '1:30 PM' },
];

export function DeliveryEarningsScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AppHeader title="Earnings" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Today's Earnings</Text>
          <Text style={styles.summaryAmount}>₹{TODAY_STATS.earned}</Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryItemValue}>{TODAY_STATS.orders}</Text>
              <Text style={styles.summaryItemLabel}>Orders</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryItemValue}>{TODAY_STATS.km} km</Text>
              <Text style={styles.summaryItemLabel}>Covered</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Completed Today</Text>
        {COMPLETED_ORDERS.map(order => (
          <View key={order.id} style={styles.row}>
            <View>
              <Text style={styles.rowName}>{order.customerName}</Text>
              <Text style={styles.rowId}>{order.id} · {order.time}</Text>
            </View>
            <Text style={styles.rowEarnings}>+₹{order.earnings}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { padding: spacing.lg, gap: spacing.md },
    summaryCard: {
      backgroundColor: '#1A9E55',
      borderRadius: radius.xl,
      padding: spacing.xl,
      alignItems: 'center',
      gap: spacing.md,
    },
    summaryLabel: { fontSize: 13, color: 'rgba(255,255,255,0.75)', fontWeight: '600' },
    summaryAmount: { fontSize: 48, fontWeight: '900', color: '#FFFFFF', letterSpacing: -1 },
    summaryRow: { flexDirection: 'row', gap: spacing.xl, marginTop: spacing.xs },
    summaryItem: { alignItems: 'center', gap: 2 },
    summaryItemValue: { fontSize: 18, fontWeight: '800', color: '#FFFFFF' },
    summaryItemLabel: { fontSize: 12, color: 'rgba(255,255,255,0.7)' },
    summaryDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.3)' },
    sectionTitle: { fontSize: 14, fontWeight: '700', color: colors.textMuted, marginTop: spacing.sm },
    row: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      padding: spacing.lg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    rowName: { fontSize: 15, fontWeight: '700', color: colors.text },
    rowId: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
    rowEarnings: { fontSize: 16, fontWeight: '800', color: '#1A9E55' },
  });
}
