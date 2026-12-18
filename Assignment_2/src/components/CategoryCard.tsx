import { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { NeoColors } from '@/constants/theme';
import { Category } from '@/types/category';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export function CategoryCard({ category, onPress }: CategoryCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [category.image]);

  return (
    <Pressable
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <View style={styles.imageWrapper}>
        {imageFailed ? (
          <View style={styles.imageFallback}>
            <Text style={styles.fallbackBadge}>{category.name.slice(0, 2).toUpperCase()}</Text>
          </View>
        ) : (
          <Image
            source={{ uri: category.image }}
            style={styles.image}
            resizeMode="cover"
            accessibilityLabel={category.name}
            onError={() => setImageFailed(true)}
          />
        )}
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={2}>
          {category.name}
        </Text>
        <Text style={styles.hint}>View items →</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: NeoColors.surface,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: NeoColors.border,
    overflow: 'hidden',
    shadowColor: NeoColors.border,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  cardPressed: {
    opacity: 0.78,
  },
  imageWrapper: {
    width: '100%',
    height: 112,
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
  fallbackBadge: {
    fontSize: 22,
    fontWeight: '900',
    color: NeoColors.inkInverted,
  },
  textContainer: {
    padding: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: '800',
    color: NeoColors.ink,
    lineHeight: 20,
  },
  hint: {
    fontSize: 12,
    fontWeight: '700',
    color: NeoColors.inkMuted,
    marginTop: 4,
  },
});
