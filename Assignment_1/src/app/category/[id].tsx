import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/ProductCard';
import { NeoColors } from '@/constants/theme';
import { categories } from '@/data/categories';
import { Product, products } from '@/data/products';

export default function CategoryDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const categoryId = Array.isArray(id) ? id[0] : id;

  const category = categories.find((item) => item.id === categoryId);
  const categoryProducts = products.filter((product) => product.categoryId === categoryId);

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

      {category ? (
        <FlatList
          data={categoryProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.headerCard}>
              <Text style={styles.badge}>SST1 · CATEGORY</Text>
              <Text style={styles.title}>{category.name}</Text>
              <Text style={styles.subtitle}>
                {categoryProducts.length}{' '}
                {categoryProducts.length === 1 ? 'item available' : 'items available'}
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
          renderItem={({ item }) => (
            <View style={styles.cardSlot}>
              <ProductCard product={item} onAdd={handleAddProduct} />
            </View>
          )}
        />
      ) : (
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundMessage}>
            We could not find a campus category matching “{categoryId ?? 'unknown'}”.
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
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: NeoColors.ink,
    marginBottom: 8,
  },
  notFoundMessage: {
    fontSize: 14,
    lineHeight: 20,
    color: NeoColors.inkMuted,
    textAlign: 'center',
    marginBottom: 20,
  },
  backButton: {
    alignSelf: 'center',
    backgroundColor: NeoColors.ink,
    paddingHorizontal: 18,
    paddingVertical: 12,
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
});
