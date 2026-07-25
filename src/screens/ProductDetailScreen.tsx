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
          <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
          <Pressable style={styles.backButton} onPress={() => navigation.goBack()} hitSlop={8}>
            <Text style={styles.backIcon}>←</Text>
          </Pressable>
          {discount ? (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{discount}% OFF</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.info}>
          <Text style={typography.heading}>{product.name}</Text>
          <Text style={typography.caption}>{product.unit}</Text>
          <View style={styles.priceRow}>
            <Text style={typography.price}>₹{product.price}</Text>
            {product.mrp ? <Text style={styles.mrp}>₹{product.mrp}</Text> : null}
          </View>
          {/* ETA delivery strip */}
          <View style={styles.etaStrip}>
            <Text style={styles.etaIcon}>⚡</Text>
            <Text style={styles.etaText}>Delivery in <Text style={styles.etaBold}>10 minutes</Text></Text>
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
      backgroundColor: '#F2F8F3',
      height: 280,
      position: 'relative',
    },
    image: {
      width: '100%',
      height: '100%',
    },
    backButton: {
      position: 'absolute',
      top: spacing.sm,
      left: spacing.lg,
      width: 38,
      height: 38,
      borderRadius: radius.full,
      backgroundColor: 'rgba(255,255,255,0.9)',
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 4,
      shadowOffset: { width: 0, height: 2 },
      elevation: 3,
    },
    backIcon: {
      fontSize: 18,
      color: colors.text,
    },
    discountBadge: {
      position: 'absolute',
      top: spacing.sm,
      right: spacing.lg,
      backgroundColor: '#E53935',
      borderRadius: radius.sm,
      paddingVertical: 4,
      paddingHorizontal: spacing.sm,
    },
    discountText: {
      color: '#FFFFFF',
      fontWeight: '700',
      fontSize: 11,
    },
    info: {
      padding: spacing.lg,
      gap: spacing.xs,
    },
    etaStrip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      backgroundColor: colors.primaryLight,
      borderRadius: radius.sm,
      paddingVertical: spacing.xs + 2,
      paddingHorizontal: spacing.sm,
      alignSelf: 'flex-start',
      marginTop: spacing.xs,
    },
    etaIcon: {
      fontSize: 13,
    },
    etaText: {
      fontSize: 12,
      color: colors.primary,
    },
    etaBold: {
      fontWeight: '800',
      color: colors.primaryDark,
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
