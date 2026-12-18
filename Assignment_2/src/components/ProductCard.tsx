import { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { NeoColors } from '@/constants/theme';
import { Product } from '@/types/product';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [product.image]);

  return (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        {imageFailed ? (
          <View style={styles.imageFallback}>
            <Text style={styles.fallbackText}>{product.name.slice(0, 2).toUpperCase()}</Text>
          </View>
        ) : (
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="cover"
            accessibilityLabel={product.name}
            onError={() => setImageFailed(true)}
          />
        )}
      </View>

      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity} numberOfLines={1}>
          {product.quantity}
        </Text>

        <View style={styles.footerRow}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            onPress={() => onAdd(product)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
            style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}>
            <Text style={styles.addButtonText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: NeoColors.surface,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: NeoColors.border,
    overflow: 'hidden',
    justifyContent: 'space-between',
    shadowColor: NeoColors.border,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  imageWrapper: {
    width: '100%',
    height: 120,
    backgroundColor: NeoColors.surfaceMuted,
    borderBottomWidth: 2,
    borderBottomColor: NeoColors.border,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: NeoColors.ink,
  },
  fallbackText: {
    fontSize: 20,
    fontWeight: '900',
    color: NeoColors.inkInverted,
  },
  body: {
    padding: 12,
    flex: 1,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 14,
    fontWeight: '800',
    color: NeoColors.ink,
    lineHeight: 19,
    minHeight: 38,
  },
  quantity: {
    fontSize: 12,
    color: NeoColors.inkMuted,
    marginTop: 4,
    marginBottom: 10,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: '900',
    color: NeoColors.ink,
  },
  addButton: {
    backgroundColor: NeoColors.ink,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 4,
  },
  addButtonPressed: {
    opacity: 0.78,
  },
  addButtonText: {
    fontSize: 12,
    fontWeight: '800',
    color: NeoColors.inkInverted,
    letterSpacing: 0.6,
  },
});
