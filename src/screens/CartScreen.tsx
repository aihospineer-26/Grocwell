import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../components/AppHeader';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { CartLineItem } from '../components/CartLineItem';
import { MainTabParamList, RootStackParamList } from '../navigation/types';
import { placeOrder } from '../services/orders';
import { useCart } from '../state/CartContext';
import { useCatalog } from '../state/CatalogContext';
import { useLocation } from '../state/LocationContext';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../theme';

const DELIVERY_FEE = 20;
const FREE_DELIVERY_THRESHOLD = 200;

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Cart'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function CartScreen({ navigation }: Props) {
  const { quantities, totalItems, totalPrice, clearCart } = useCart();
  const { products, refetchProducts } = useCatalog();
  const { address } = useLocation();
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const cartProducts = products.filter((p) => (quantities[p.id] ?? 0) > 0);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [coupon, setCoupon] = useState('');
  const hasAddress = address.id !== '';

  const actualDeliveryFee = totalPrice >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const deliveryProgress = Math.min(totalPrice / FREE_DELIVERY_THRESHOLD, 1);
  const amountLeft = Math.max(FREE_DELIVERY_THRESHOLD - totalPrice, 0);

  const totalSavings = cartProducts.reduce((sum, p) => {
    const qty = quantities[p.id] ?? 0;
    return sum + (p.mrp && p.mrp > p.price ? (p.mrp - p.price) * qty : 0);
  }, 0);

  const handlePlaceOrder = async () => {
    if (!hasAddress) {
      setOrderError('Please add a delivery address before placing an order.');
      return;
    }
    setOrderError(null);
    setIsPlacingOrder(true);
    try {
      const items = Object.entries(quantities).map(([productId, qty]) => ({ productId, qty }));
      await placeOrder(items);
      await refetchProducts();
      clearCart();
      navigation.navigate('OrderConfirmation');
    } catch (err) {
      setOrderError(err instanceof Error ? err.message : 'Could not place order. Please try again.');
    } finally {
      setIsPlacingOrder(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AppHeader title="Your Cart" />

      {totalItems === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🛒</Text>
          <Text style={[typography.subheading, { textAlign: 'center' }]}>Your cart is empty</Text>
          <Text style={[typography.body, styles.emptyText]}>
            Add some fresh groceries to get started.
          </Text>
          <Pressable style={styles.emptyButton} onPress={() => (navigation as any).navigate('Home')}>
            <Text style={styles.emptyButtonText}>Browse Products</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={cartProducts}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
          renderItem={({ item }) => <CartLineItem product={item} />}
          ListHeaderComponent={
            <>
              {/* Free delivery progress bar */}
              <View style={styles.progressCard}>
                {amountLeft > 0 ? (
                  <>
                    <Text style={styles.progressLabel}>
                      Add{' '}
                      <Text style={styles.progressAmount}>₹{amountLeft} more</Text>
                      {' '}for free delivery 🚚
                    </Text>
                    <View style={styles.progressTrack}>
                      <View
                        style={[
                          styles.progressFill,
                          { width: `${Math.round(deliveryProgress * 100)}%` as any },
                        ]}
                      />
                    </View>
                  </>
                ) : (
                  <Text style={styles.progressFree}>🎉 You've unlocked free delivery!</Text>
                )}
              </View>

              <Card style={styles.addressCard}>
                <View>
                  <Text style={typography.caption}>Deliver to</Text>
                  <Text style={typography.subheading}>
                    {hasAddress ? address.label : 'No address selected'}
                  </Text>
                  {hasAddress ? <Text style={typography.caption}>{address.line1}</Text> : null}
                </View>
                <Pressable onPress={() => navigation.navigate('Addresses')}>
                  <Text style={styles.changeText}>Change</Text>
                </Pressable>
              </Card>
            </>
          }
          ListFooterComponent={
            <Card style={styles.summaryCard}>
              {/* Coupon input */}
              <View style={styles.couponRow}>
                <View style={styles.couponInput}>
                  <Text style={styles.couponEmoji}>🏷️</Text>
                  <TextInput
                    style={styles.couponField}
                    placeholder="Enter coupon code"
                    placeholderTextColor={colors.textMuted}
                    value={coupon}
                    onChangeText={setCoupon}
                    autoCapitalize="characters"
                  />
                </View>
                <Pressable style={styles.couponApply}>
                  <Text style={styles.couponApplyText}>Apply</Text>
                </Pressable>
              </View>

              <View style={styles.divider} />

              <View style={styles.summaryRow}>
                <Text style={typography.body}>Subtotal</Text>
                <Text style={typography.body}>₹{totalPrice}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={typography.body}>Delivery Fee</Text>
                {actualDeliveryFee === 0 ? (
                  <View style={styles.freeDeliveryRow}>
                    <Text style={styles.freeDeliveryStrike}>₹{DELIVERY_FEE}</Text>
                    <Text style={styles.freeDeliveryLabel}>FREE</Text>
                  </View>
                ) : (
                  <Text style={typography.body}>₹{actualDeliveryFee}</Text>
                )}
              </View>
              <View style={[styles.summaryRow, styles.totalRow]}>
                <Text style={typography.subheading}>Total</Text>
                <Text style={typography.subheading}>₹{totalPrice + actualDeliveryFee}</Text>
              </View>

              {totalSavings > 0 ? (
                <View style={styles.savingsCard}>
                  <Text style={styles.savingsText}>🎉 You saved ₹{totalSavings} on this order!</Text>
                </View>
              ) : null}
            </Card>
          }
        />
      )}

      {totalItems > 0 ? (
        <View style={styles.footer}>
          {orderError ? <Text style={styles.error}>{orderError}</Text> : null}
          <Button
            label={isPlacingOrder ? 'Placing Order...' : `Place Order · ₹${totalPrice + actualDeliveryFee}`}
            onPress={handlePlaceOrder}
          />
        </View>
      ) : null}
    </SafeAreaView>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    listContent: {
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.xl,
    },
    progressCard: {
      backgroundColor: colors.surface,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.border,
      padding: spacing.md,
      marginBottom: spacing.md,
      gap: spacing.sm,
    },
    progressLabel: {
      fontSize: 13,
      fontWeight: '500',
      color: colors.text,
    },
    progressAmount: {
      color: colors.primary,
      fontWeight: '700',
    },
    progressTrack: {
      height: 5,
      backgroundColor: colors.surfaceMuted,
      borderRadius: radius.full,
      overflow: 'hidden',
    },
    progressFill: {
      height: '100%',
      backgroundColor: colors.primary,
      borderRadius: radius.full,
    },
    progressFree: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.primary,
      textAlign: 'center',
    },
    addressCard: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: spacing.md,
    },
    changeText: {
      color: colors.primary,
      fontWeight: '700',
      fontSize: 13,
    },
    summaryCard: {
      marginTop: spacing.lg,
      gap: spacing.sm,
    },
    couponRow: {
      flexDirection: 'row',
      gap: spacing.sm,
    },
    couponInput: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      borderWidth: 1.5,
      borderStyle: 'dashed',
      borderColor: colors.border,
      borderRadius: radius.sm,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs + 2,
    },
    couponEmoji: {
      fontSize: 14,
    },
    couponField: {
      flex: 1,
      fontSize: 13,
      color: colors.text,
      paddingVertical: 0,
    },
    couponApply: {
      backgroundColor: colors.primaryLight,
      borderRadius: radius.sm,
      paddingHorizontal: spacing.md,
      justifyContent: 'center',
    },
    couponApplyText: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.primary,
    },
    divider: {
      height: 1,
      backgroundColor: colors.border,
    },
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    freeDeliveryRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
    },
    freeDeliveryStrike: {
      fontSize: 13,
      color: colors.textMuted,
      textDecorationLine: 'line-through',
    },
    freeDeliveryLabel: {
      fontSize: 12,
      fontWeight: '700',
      color: colors.primary,
    },
    totalRow: {
      borderTopWidth: 1,
      borderTopColor: colors.border,
      paddingTop: spacing.sm,
      marginTop: spacing.xs,
    },
    savingsCard: {
      backgroundColor: colors.primaryLight,
      borderRadius: radius.sm,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      marginTop: spacing.xs,
    },
    savingsText: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.primary,
      textAlign: 'center',
    },
    footer: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      backgroundColor: colors.surface,
      gap: spacing.sm,
    },
    error: {
      color: colors.danger,
      fontSize: 13,
      textAlign: 'center',
    },
    emptyState: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
      paddingHorizontal: spacing.xl,
    },
    emptyEmoji: {
      fontSize: 52,
      marginBottom: spacing.sm,
    },
    emptyText: {
      textAlign: 'center',
      color: colors.textMuted,
    },
    emptyButton: {
      marginTop: spacing.md,
      backgroundColor: colors.primary,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.xl,
      borderRadius: radius.full,
    },
    emptyButtonText: {
      color: colors.textOnPrimary,
      fontWeight: '700',
      fontSize: 14,
    },
  });
}
