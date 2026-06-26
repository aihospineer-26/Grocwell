import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../components/Button';
import { RootStackParamList } from '../navigation/types';
import { useCart } from '../state/CartContext';
import { useCatalog } from '../state/CatalogContext';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;

export function ProductDetailScreen({ route, navigation }: Props) {
  const { getProductById } = useCatalog();
  const product = getProductById(route.params.productId);
  const { getQuantity, increment, decrement } = useCart();
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  if (!product) return null;

  const quantity = getQuantity(product.id);
  const isOutOfStock = product.stock <= 0;
  const discount = product.mrp && product.mrp > product.price
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : null;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.imageWrap}>
          <Image source={{ uri: product.image }} style={styles.image} />
          <Pressable style={styles.backButton} onPress={() => navigation.goBack()} hitSlop={8}>
            <Text style={styles.backIcon}>←</Text>
          </Pressable>
        </View>

        <View style={styles.info}>
          {discount ? (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{discount}% OFF</Text>
            </View>
          ) : null}
          <Text style={typography.heading}>{product.name}</Text>
          <Text style={typography.caption}>{product.unit}</Text>
          <View style={styles.priceRow}>
            <Text style={typography.price}>₹{product.price}</Text>
            {product.mrp ? <Text style={styles.mrp}>₹{product.mrp}</Text> : null}
          </View>
          <Text style={[typography.body, styles.description]}>{product.description}</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        {isOutOfStock ? (
          <Text style={styles.outOfStock}>Out of stock</Text>
        ) : quantity === 0 ? (
          <Button label="Add to Cart" onPress={() => increment(product.id)} />
        ) : (
          <View style={styles.stepper}>
            <Pressable style={styles.stepperButton} onPress={() => decrement(product.id)}>
              <Text style={styles.stepperButtonText}>−</Text>
            </Pressable>
            <Text style={styles.stepperValue}>{quantity} in cart</Text>
            <Pressable style={styles.stepperButton} onPress={() => increment(product.id)}>
              <Text style={styles.stepperButtonText}>+</Text>
            </Pressable>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      paddingBottom: spacing.xl,
    },
    imageWrap: {
      backgroundColor: colors.surfaceMuted,
      height: 260,
    },
    image: {
      width: '100%',
      height: '100%',
    },
    backButton: {
      position: 'absolute',
      top: spacing.sm,
      left: spacing.lg,
      width: 36,
      height: 36,
      borderRadius: radius.full,
      backgroundColor: colors.surface,
      alignItems: 'center',
      justifyContent: 'center',
    },
    backIcon: {
      fontSize: 18,
      color: colors.text,
    },
    info: {
      padding: spacing.lg,
      gap: spacing.xs,
    },
    discountBadge: {
      backgroundColor: colors.accentLight,
      borderRadius: radius.full,
      paddingVertical: spacing.xs / 2,
      paddingHorizontal: spacing.sm,
      alignSelf: 'flex-start',
      marginBottom: spacing.xs,
    },
    discountText: {
      color: colors.accent,
      fontWeight: '700',
      fontSize: 11,
    },
    priceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      marginTop: spacing.xs,
    },
    mrp: {
      fontSize: 14,
      color: colors.textMuted,
      textDecorationLine: 'line-through',
    },
    outOfStock: {
      color: colors.danger,
      fontWeight: '700',
      textAlign: 'center',
      paddingVertical: spacing.sm,
    },
    description: {
      marginTop: spacing.md,
      color: colors.textMuted,
      lineHeight: 20,
    },
    footer: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      backgroundColor: colors.surface,
    },
    stepper: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: colors.primary,
      borderRadius: radius.md,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.lg,
    },
    stepperButton: {
      paddingHorizontal: spacing.md,
    },
    stepperButtonText: {
      color: colors.textOnPrimary,
      fontWeight: '700',
      fontSize: 18,
    },
    stepperValue: {
      color: colors.textOnPrimary,
      fontWeight: '700',
      fontSize: 14,
    },
  });
}
