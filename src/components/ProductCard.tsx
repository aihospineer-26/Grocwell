import React, { useMemo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useCart } from '../state/CartContext';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../theme';
import { Badge } from './Badge';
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
      <Pressable onPress={onPress}>
        <View style={styles.imageArea}>
          <Image source={{ uri: image }} style={styles.image} />
        </View>
        {discount ? (
          <View style={styles.badgeWrap}>
            <Badge label={`${discount}% OFF`} />
          </View>
        ) : null}
        <Text style={typography.subheading} numberOfLines={1}>
          {name}
        </Text>
        <Text style={typography.caption}>{unit}</Text>
      </Pressable>
      <View style={styles.bottomRow}>
        <View>
          <Text style={typography.price}>₹{price}</Text>
          {mrp ? <Text style={styles.mrp}>₹{mrp}</Text> : null}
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
    },
    imageArea: {
      backgroundColor: colors.surfaceMuted,
      borderRadius: radius.md,
      height: 90,
      overflow: 'hidden',
      marginBottom: spacing.sm,
    },
    image: {
      width: '100%',
      height: '100%',
    },
    badgeWrap: {
      position: 'absolute',
      top: spacing.md,
      left: spacing.md,
    },
    bottomRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: spacing.sm,
    },
    mrp: {
      fontSize: 12,
      color: colors.textMuted,
      textDecorationLine: 'line-through',
    },
    addButton: {
      borderWidth: 1,
      borderColor: colors.primary,
      borderRadius: radius.sm,
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.md,
      backgroundColor: colors.surface,
    },
    addButtonText: {
      color: colors.primary,
      fontWeight: '700',
      fontSize: 12,
    },
    outOfStock: {
      color: colors.danger,
      fontWeight: '600',
      fontSize: 12,
    },
    stepper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.primary,
      borderRadius: radius.sm,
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
