import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '@/data/categories';

export default function CategoryDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const categoryId = Array.isArray(id) ? id[0] : id;

  const category = categories.find((item) => item.id === categoryId);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <View style={styles.container}>
          <View style={styles.bannerCard}>
            <Text style={styles.badge}>CAMPUS CATEGORY</Text>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.placeholder}>
              Products coming next — curated student items for {category.name} will appear here.
            </Text>
          </View>

          <Pressable
            onPress={handleBack}
            accessibilityRole="button"
            accessibilityLabel="Back to Home"
            style={({ pressed }) => [styles.backButton, pressed && styles.buttonPressed]}>
            <Text style={styles.backButtonText}>← Back to Categories</Text>
          </Pressable>
        </View>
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
    backgroundColor: '#F6F8FB',
  },
  container: {
    flex: 1,
    padding: 16,
  },
  bannerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
  },
  badge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D97706',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F2942',
    marginBottom: 10,
  },
  placeholder: {
    fontSize: 15,
    lineHeight: 22,
    color: '#475569',
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
  },
  notFoundMessage: {
    fontSize: 14,
    lineHeight: 20,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 20,
  },
  backButton: {
    alignSelf: 'center',
    backgroundColor: '#0F2942',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonPressed: {
    opacity: 0.78,
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
