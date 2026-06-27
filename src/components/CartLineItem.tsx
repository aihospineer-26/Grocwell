import React, { useMemo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useCart } from '../state/CartContext';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../theme';
import { ProductWithStock } from '../services/catalog';
import { Card } from './Card';

export function CartLineItem({ product }: { product: ProductWithStock }) {
  const { getQuantity, increment, decrement } = useCart();
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const quantity = getQuantity(product.id);
  const isAtStockLimit = quantity >= product.stock;

  return (
    <Card style={styles.card}>
      <View style={styles.imageArea}>
        <Image source={{ uri: product.image }} style={styles.image} />
      </View>
      <View style={styles.info}>
        <Text style={typography.subheading} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={typography.caption}>{product.unit}</Text>
        <Text style={typography.price}>₹{product.price * quantity}</Text>
      </View>
      <View style={styles.stepper}>
        <Pressable style={styles.stepperButton} onPress={() => decrement(product.id)}>
          <Text style={styles.stepperButtonText}>−</Text>
        </Pressable>
        <Text style={styles.stepperValue}>{quantity}</Text>
        <Pressable
          style={[styles.stepperButton, isAtStockLimit && styles.stepperButtonDisabled]}
          onPress={() => !isAtStockLimit && increment(product.id)}
        >
          <Text style={styles.stepperButtonText}>+</Text>
        </Pressable>
      </View>
    </Card>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
    },
    imageArea: {
      backgroundColor: colors.surfaceMuted,
      borderRadius: radius.md,
      width: 56,
      height: 56,
      overflow: 'hidden',
    },
    image: {
      width: '100%',
      height: '100%',
    },
    info: {
      flex: 1,
      gap: 2,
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
