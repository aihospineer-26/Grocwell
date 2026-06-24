import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useCart } from '../state/CartContext';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, Typography, radius, spacing } from '../theme';

export function CartSummaryBar({ onPress }: { onPress?: () => void }) {
  const { totalItems, totalPrice } = useCart();
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors, typography), [colors, typography]);

  if (totalItems === 0) return null;

  return (
    <Pressable style={styles.bar} onPress={onPress}>
      <View>
        <Text style={styles.itemsText}>{totalItems} item{totalItems > 1 ? 's' : ''}</Text>
        <Text style={styles.priceText}>₹{totalPrice}</Text>
      </View>
      <Text style={styles.cta}>View Cart →</Text>
    </Pressable>
  );
}

function createStyles(colors: ColorPalette, typography: Typography) {
  return StyleSheet.create({
    bar: {
      position: 'absolute',
      left: spacing.lg,
      right: spacing.lg,
      bottom: spacing.lg,
      backgroundColor: colors.primary,
      borderRadius: radius.lg,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      shadowColor: '#000',
      shadowOpacity: 0.15,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 4 },
      elevation: 4,
    },
    itemsText: {
      ...typography.caption,
      color: colors.textOnPrimary,
      opacity: 0.85,
    },
    priceText: {
      ...typography.subheading,
      color: colors.textOnPrimary,
    },
    cta: {
      ...typography.subheading,
      color: colors.textOnPrimary,
    },
  });
}
