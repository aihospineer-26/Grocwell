import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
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
import { ColorPalette, spacing } from '../theme';

const DELIVERY_FEE = 20;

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
  const hasAddress = address.id !== '';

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
          <Text style={typography.subheading}>Your cart is empty</Text>
          <Text style={[typography.body, styles.emptyText]}>
            Add some fresh groceries to get started.
          </Text>
        </View>
      ) : (
        <FlatList
          data={cartProducts}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
          renderItem={({ item }) => <CartLineItem product={item} />}
          ListHeaderComponent={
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
          }
          ListFooterComponent={
            <Card style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <Text style={typography.body}>Subtotal</Text>
                <Text style={typography.body}>₹{totalPrice}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={typography.body}>Delivery Fee</Text>
                <Text style={typography.body}>₹{DELIVERY_FEE}</Text>
              </View>
              <View style={[styles.summaryRow, styles.totalRow]}>
                <Text style={typography.subheading}>Total</Text>
                <Text style={typography.subheading}>₹{totalPrice + DELIVERY_FEE}</Text>
              </View>
            </Card>
          }
        />
      )}

      {totalItems > 0 ? (
        <View style={styles.footer}>
          {orderError ? <Text style={styles.error}>{orderError}</Text> : null}
          <Button
            label={isPlacingOrder ? 'Placing Order...' : `Place Order · ₹${totalPrice + DELIVERY_FEE}`}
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
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    totalRow: {
      borderTopWidth: 1,
      borderTopColor: colors.border,
      paddingTop: spacing.sm,
      marginTop: spacing.xs,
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
      fontSize: 48,
      marginBottom: spacing.sm,
    },
    emptyText: {
      textAlign: 'center',
      color: colors.textMuted,
    },
  });
}
