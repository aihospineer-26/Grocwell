import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CartSummaryBar } from '../components/CartSummaryBar';
import { ProductCard } from '../components/ProductCard';
import { RootStackParamList } from '../navigation/types';
import { useCatalog } from '../state/CatalogContext';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../theme';
import { useGridColumns } from '../theme/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'Category'>;

type SortOption = 'default' | 'priceLow' | 'priceHigh';

const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: 'default', label: 'Relevance' },
  { id: 'priceLow', label: 'Price: Low to High' },
  { id: 'priceHigh', label: 'Price: High to Low' },
];

export function CategoryScreen({ route, navigation }: Props) {
  const { categoryId, categoryName } = route.params;
  const columns = useGridColumns();
  const [sort, setSort] = useState<SortOption>('default');
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { products } = useCatalog();

  const filtered = useMemo(() => {
    const items = products.filter((p) => p.categoryId === categoryId);
    if (sort === 'priceLow') return [...items].sort((a, b) => a.price - b.price);
    if (sort === 'priceHigh') return [...items].sort((a, b) => b.price - a.price);
    return items;
  }, [categoryId, sort, products]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={8}>
          <Text style={styles.back}>← Back</Text>
        </Pressable>
        <Text style={typography.heading}>{categoryName}</Text>
      </View>

      <View style={styles.sortRow}>
        {SORT_OPTIONS.map((option) => (
          <Pressable
            key={option.id}
            style={[styles.sortChip, sort === option.id && styles.sortChipActive]}
            onPress={() => setSort(option.id)}
          >
            <Text style={[styles.sortChipText, sort === option.id && styles.sortChipTextActive]}>
              {option.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        key={columns}
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={columns}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={[typography.body, styles.empty]}>No products in this category yet.</Text>
        }
        renderItem={({ item }) => (
          <ProductCard
            productId={item.id}
            image={item.image}
            name={item.name}
            unit={item.unit}
            price={item.price}
            mrp={item.mrp}
            stock={item.stock}
            onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
          />
        )}
      />

      <CartSummaryBar onPress={() => navigation.navigate('MainTabs', { screen: 'Cart' })} />
    </SafeAreaView>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.sm,
      paddingBottom: spacing.md,
      gap: spacing.xs,
    },
    back: {
      color: colors.primary,
      fontWeight: '600',
      marginBottom: spacing.xs,
    },
    sortRow: {
      flexDirection: 'row',
      gap: spacing.sm,
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.md,
    },
    sortChip: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.full,
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.md,
      backgroundColor: colors.surface,
    },
    sortChipActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    sortChipText: {
      fontSize: 12,
      fontWeight: '600',
      color: colors.textMuted,
    },
    sortChipTextActive: {
      color: colors.textOnPrimary,
    },
    listContent: {
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.xxl * 2,
    },
    row: {
      gap: spacing.md,
      marginBottom: spacing.md,
    },
    empty: {
      marginTop: spacing.xl,
      textAlign: 'center',
    },
  });
}
