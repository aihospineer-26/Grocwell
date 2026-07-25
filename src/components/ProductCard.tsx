import React, { useMemo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useCart } from '../state/CartContext';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../theme';
import { Card } from './Card';

type ProductCardProps = {
  productId: string;
  image: string;
  name: string;
  unit: string;
  price: number;
  mrp?: number;
  stock?: number;
  onPress?: () => void;
};

export function ProductCard({ productId, image, name, unit, price, mrp, stock, onPress }: ProductCardProps) {
  const { getQuantity, increment, decrement } = useCart();
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const quantity = getQuantity(productId);
  const discount = mrp && mrp > price ? Math.round(((mrp - price) / mrp) * 100) : null;
  const isOutOfStock = stock !== undefined && stock <= 0;
  const isAtStockLimit = stock !== undefined && quantity >= stock;

  return (
    <Card style={styles.card}>
      <Pressable onPress={onPress} style={styles.imageWrap}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />
          {discount ? (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{discount}% OFF</Text>
            </View>
          ) : null}
        </View>
      </Pressable>

      <View style={styles.info}>
        <Text style={[typography.subheading, styles.name]} numberOfLines={2}>
          {name}
        </Text>
        <Text style={[typography.caption, styles.unit]}>{unit}</Text>
      </View>

      <View style={styles.bottomRow}>
        <View>
          <Text style={typography.price}>₹{price}</Text>
          {mrp && mrp > price ? <Text style={styles.mrp}>₹{mrp}</Text> : null}
        </View>
        {isOutOfStock ? (
          <Text style={styles.outOfStock}>Out of stock</Text>
        ) : quantity === 0 ? (
          <Pressable style={styles.addButton} onPress={() => increment(productId)}>
            <Text style={styles.addButtonText}>ADD</Text>
          </Pressable>
        ) : (
          <View style={styles.stepper}>
            <Pressable style={styles.stepperButton} onPress={() => decrement(productId)}>
              <Text style={styles.stepperButtonText}>−</Text>
            </Pressable>
            <Text style={styles.stepperValue}>{quantity}</Text>
            <Pressable
              style={[styles.stepperButton, isAtStockLimit && styles.stepperButtonDisabled]}
              onPress={() => !isAtStockLimit && increment(productId)}
            >
              <Text style={styles.stepperButtonText}>+</Text>
            </Pressable>
          </View>
        )}
      </View>
    </Card>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    card: {
      flex: 1,
      flexDirection: 'column',
      justifyContent: 'space-between',
    },
    imageWrap: {
      width: '100%',
    },
    imageContainer: {
      width: '100%',
      aspectRatio: 1,
      backgroundColor: '#F7F8F5',
      borderRadius: radius.md,
      overflow: 'hidden',
      marginBottom: spacing.sm,
      alignItems: 'center',
      justifyContent: 'center',
    },
    image: {
      width: '85%',
      height: '85%',
    },
    discountBadge: {
      position: 'absolute',
      top: spacing.xs,
      left: spacing.xs,
      backgroundColor: '#E53935',
      borderRadius: radius.sm,
      paddingVertical: 2,
      paddingHorizontal: 6,
    },
    discountText: {
      color: '#FFFFFF',
      fontWeight: '700',
      fontSize: 10,
    },
    info: {
      flex: 1,
      gap: 2,
    },
    name: {
      fontSize: 13,
      lineHeight: 17,
    },
    unit: {
      color: colors.textMuted,
    },
    bottomRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: spacing.sm,
    },
    mrp: {
      fontSize: 11,
      color: colors.textMuted,
      textDecorationLine: 'line-through',
    },
    addButton: {
      backgroundColor: colors.primary,
      borderRadius: radius.sm,
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.md,
      shadowColor: colors.primary,
      shadowOpacity: 0.35,
      shadowRadius: 6,
      shadowOffset: { width: 0, height: 3 },
      elevation: 3,
    },
    addButtonText: {
      color: '#FFFFFF',
      fontWeight: '700',
      fontSize: 12,
      letterSpacing: 0.5,
    },
    outOfStock: {
      color: colors.danger,
      fontWeight: '600',
      fontSize: 11,
    },
    stepper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.primary,
      borderRadius: radius.sm,
      shadowColor: colors.primary,
      shadowOpacity: 0.3,
      shadowRadius: 5,
      shadowOffset: { width: 0, height: 2 },
      elevation: 2,
    },
    stepperButton: {
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.sm,
    },
    stepperButtonDisabled: {
      opacity: 0.4,
    },
    stepperButtonText: {
      color: colors.textOnPrimary,
      fontWeight: '700',
      fontSize: 14,
    },
    stepperValue: {
      color: colors.textOnPrimary,
      fontWeight: '700',
      fontSize: 13,
      minWidth: 18,
      textAlign: 'center',
    },
  });
}
