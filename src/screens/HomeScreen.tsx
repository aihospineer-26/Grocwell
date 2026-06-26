import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../components/AppHeader';
import { CartSummaryBar } from '../components/CartSummaryBar';
import { CategoryItem } from '../components/CategoryItem';
import { ProductCard } from '../components/ProductCard';
import { PromoBanner } from '../components/PromoBanner';
import { MainTabParamList, RootStackParamList } from '../navigation/types';
import { useCatalog } from '../state/CatalogContext';
import { useTheme } from '../state/ThemeContext';
import { ColorPalette, radius, spacing } from '../theme';
import { useGridColumns } from '../theme/responsive';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function HomeScreen({ navigation }: Props) {
  const columns = useGridColumns();
  const [search, setSearch] = useState('');
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { products, categories, isLoading, error } = useCatalog();

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return products;
    return products.filter((product) => product.name.toLowerCase().includes(query));
  }, [search, products]);

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.container, styles.centered]} edges={['top']}>
        <ActivityIndicator color={colors.primary} />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={[styles.container, styles.centered]} edges={['top']}>
        <Text style={typography.body}>Couldn't load products. Please try again later.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        key={columns}
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        numColumns={columns}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            <AppHeader />

            <TextInput
              style={styles.searchBar}
              placeholder="Search for fruits, vegetables..."
              placeholderTextColor={colors.textMuted}
              value={search}
              onChangeText={setSearch}
            />

            {!search ? (
              <>
                <View style={styles.bannerWrap}>
                  <PromoBanner />
                </View>

                <Text style={[typography.subheading, styles.sectionTitle]}>Categories</Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.categoryRow}
                >
                  {categories.map((category) => (
                    <CategoryItem
                      key={category.id}
                      image={category.image}
                      name={category.name}
                      onPress={() =>
                        navigation.navigate('Category', {
                          categoryId: category.id,
                          categoryName: category.name,
                        })
                      }
                    />
                  ))}
                </ScrollView>
              </>
            ) : null}

            <Text style={[typography.subheading, styles.sectionTitle]}>
              {search ? `Results for "${search}"` : 'Popular Picks'}
            </Text>
          </>
        }
        ListEmptyComponent={
          <Text style={[typography.body, styles.empty]}>No products match your search.</Text>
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
      <CartSummaryBar onPress={() => navigation.navigate('Cart')} />
    </SafeAreaView>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    centered: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    listContent: {
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.xl,
    },
    searchBar: {
      backgroundColor: colors.surface,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.border,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      fontSize: 14,
      color: colors.text,
    },
    bannerWrap: {
      marginTop: spacing.lg,
    },
    sectionTitle: {
      marginTop: spacing.lg,
      marginBottom: spacing.sm,
    },
    categoryRow: {
      gap: spacing.md,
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
