import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/ProductCard';
import { NeoColors } from '@/constants/theme';
import { Category } from '@/types/category';
import { Product } from '@/types/product';

import { supabase, supabaseConfigError } from '../../../utils/supabase';

type GridItem =
  | { kind: 'product'; product: Product }
  | { kind: 'spacer'; id: string };

export default function CategoryDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const rawId = Array.isArray(id) ? id[0] : id;
  const categoryId = rawId?.trim() ?? '';

  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isActive = true;

    async function fetchCategoryDetails() {
      // Reset stale state immediately when route ID changes
      setLoading(true);
      setErrorMessage(null);
      setCategory(null);
      setProducts([]);

      if (supabaseConfigError || !supabase) {
        if (isActive) {
          setErrorMessage(supabaseConfigError ?? 'Supabase client is not configured.');
          setLoading(false);
        }
        return;
      }

      if (!categoryId || !/^\d+$/.test(categoryId)) {
        if (isActive) {
          setLoading(false);
        }
        return;
      }

      const numericCategoryId = Number(categoryId);
      if (!Number.isSafeInteger(numericCategoryId) || numericCategoryId <= 0) {
        if (isActive) {
          setLoading(false);
        }
        return;
      }

      try {
        const [categoryResult, productsResult] = await Promise.all([
          supabase
            .from('category')
            .select('id, name, image')
            .eq('id', numericCategoryId)
            .maybeSingle(),
          supabase
            .from('products')
            .select('id, name, image, quantity, price, category_id')
            .eq('category_id', numericCategoryId)
            .order('id', { ascending: true }),
        ]);

        if (!isActive) return;

        if (categoryResult.error || productsResult.error) {
          setErrorMessage(
            categoryResult.error?.message ||
              productsResult.error?.message ||
              'Unable to load category products.'
          );
          return;
        }

        if (!categoryResult.data) {
          setCategory(null);
          setProducts([]);
          return;
        }

        const normalizedCategory: Category = {
          id: String(categoryResult.data.id),
          name: String(categoryResult.data.name),
          image: String(categoryResult.data.image),
        };

        const normalizedProducts: Product[] = (productsResult.data ?? []).map((row) => ({
          id: String(row.id),
          category_id: String(row.category_id),
          name: String(row.name),
          price: Number(row.price),
          quantity: String(row.quantity),
          image: String(row.image),
        }));

        setCategory(normalizedCategory);
        setProducts(normalizedProducts);
      } catch (err) {
        if (!isActive) return;
        setErrorMessage(
          err instanceof Error ? err.message : 'Network error while loading category products.'
        );
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    void fetchCategoryDetails();

    return () => {
      isActive = false;
    };
  }, [categoryId, reloadKey]);

  const gridData = useMemo<GridItem[]>(() => {
    const items: GridItem[] = products.map((product) => ({
      kind: 'product',
      product,
    }));
    // Keep odd-count 2-column rows aligned without adding a fake database product
    if (items.length % 2 === 1) {
      items.push({ kind: 'spacer', id: 'layout-empty-cell' });
    }
    return items;
  }, [products]);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const handleAddProduct = (product: Product) => {
    const title = product.name;
    const message = `Cart is coming soon! "${product.name}" (₹${product.price}) will be addable in a future update.`;
    if (Platform.OS === 'web') {
      window.alert(`${title}\n\n${message}`);
      return;
    }
    Alert.alert(title, message);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {loading ? (
        <View style={styles.centeredContainer} accessibilityLiveRegion="polite">
          <ActivityIndicator size="small" color={NeoColors.ink} />
          <Text style={styles.stateTitle}>Loading category products...</Text>
        </View>
      ) : errorMessage ? (
        <View style={styles.centeredContainer}>
          <Text style={styles.notFoundTitle}>Could not load products</Text>
          <Text style={styles.notFoundMessage}>{errorMessage}</Text>
          <View style={styles.actionRow}>
            <Pressable
              onPress={() => setReloadKey((count) => count + 1)}
              accessibilityRole="button"
              accessibilityLabel="Retry loading category"
              style={({ pressed }) => [styles.backButton, pressed && styles.buttonPressed]}>
              <Text style={styles.backButtonText}>Retry</Text>
            </Pressable>
            <Pressable
              onPress={handleBack}
              accessibilityRole="button"
              accessibilityLabel="Return to Home"
              style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed]}>
              <Text style={styles.secondaryButtonText}>Back to Home</Text>
            </Pressable>
          </View>
        </View>
      ) : category ? (
        <FlatList
          data={gridData}
          keyExtractor={(item) => (item.kind === 'product' ? item.product.id : item.id)}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.headerCard}>
              <Text style={styles.badge}>SST1 · CATEGORY</Text>
              <Text style={styles.title}>{category.name}</Text>
              <Text style={styles.subtitle}>
                {products.length} {products.length === 1 ? 'item available' : 'items available'}
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>No products in this category yet</Text>
              <Text style={styles.emptyMessage}>
                This campus category is valid, but zero items are currently listed here. Check back
                soon or browse another category.
              </Text>
              <Pressable
                onPress={handleBack}
                accessibilityRole="button"
                accessibilityLabel="Browse other categories"
                style={({ pressed }) => [styles.backButton, pressed && styles.buttonPressed]}>
                <Text style={styles.backButtonText}>Browse Other Categories</Text>
              </Pressable>
            </View>
          }
          renderItem={({ item }) =>
            item.kind === 'spacer' ? (
              <View style={styles.cardSlot} pointerEvents="none" />
            ) : (
              <View style={styles.cardSlot}>
                <ProductCard product={item.product} onAdd={handleAddProduct} />
              </View>
            )
          }
        />
      ) : (
        <View style={styles.centeredContainer}>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundMessage}>
            We could not find a campus category matching “{categoryId || 'unknown'}”.
          </Text>
          <Pressable
            onPress={handleBack}
            accessibilityRole="button"
            accessibilityLabel="Return to Home"
            style={({ pressed }) => [styles.backButton, pressed && styles.buttonPressed]}>
            <Text style={styles.backButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: NeoColors.canvas,
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  headerCard: {
    backgroundColor: NeoColors.surface,
    borderRadius: 6,
    padding: 16,
    borderWidth: 2,
    borderColor: NeoColors.border,
    marginBottom: 16,
    shadowColor: NeoColors.border,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  badge: {
    fontSize: 11,
    fontWeight: '800',
    color: NeoColors.inkMuted,
    letterSpacing: 1,
    marginBottom: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    color: NeoColors.ink,
  },
  subtitle: {
    fontSize: 13,
    color: NeoColors.inkMuted,
    marginTop: 4,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  cardSlot: {
    width: '48.5%',
  },
  emptyCard: {
    backgroundColor: NeoColors.surface,
    borderRadius: 6,
    padding: 24,
    borderWidth: 2,
    borderColor: NeoColors.border,
    alignItems: 'center',
    shadowColor: NeoColors.border,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: NeoColors.ink,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyMessage: {
    fontSize: 14,
    lineHeight: 20,
    color: NeoColors.inkMuted,
    textAlign: 'center',
    marginBottom: 18,
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 10,
  },
  stateTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: NeoColors.ink,
    textAlign: 'center',
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: NeoColors.ink,
    marginBottom: 4,
    textAlign: 'center',
  },
  notFoundMessage: {
    fontSize: 14,
    lineHeight: 20,
    color: NeoColors.inkMuted,
    textAlign: 'center',
    marginBottom: 14,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  backButton: {
    alignSelf: 'center',
    backgroundColor: NeoColors.ink,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 4,
  },
  secondaryButton: {
    alignSelf: 'center',
    backgroundColor: NeoColors.surface,
    borderWidth: 2,
    borderColor: NeoColors.border,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 4,
  },
  buttonPressed: {
    opacity: 0.78,
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: '800',
    color: NeoColors.inkInverted,
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: '800',
    color: NeoColors.ink,
  },
});
