import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryCard } from '@/components/CategoryCard';
import { NeoColors } from '@/constants/theme';
import { Category } from '@/types/category';

import { supabase, supabaseConfigError } from '../../../utils/supabase';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isActive = true;

    async function fetchCategories() {
      if (supabaseConfigError || !supabase) {
        if (isActive) {
          setErrorMessage(supabaseConfigError ?? 'Supabase client is not configured.');
          setCategories([]);
          setLoading(false);
        }
        return;
      }

      setLoading(true);
      setErrorMessage(null);

      try {
        const { data, error } = await supabase
          .from('category')
          .select('id, name, image')
          .order('id', { ascending: true });

        if (!isActive) return;

        if (error) {
          setErrorMessage(error.message || 'Unable to load campus categories.');
          setCategories([]);
          return;
        }

        const normalized: Category[] = (data ?? []).map((row) => ({
          id: String(row.id),
          name: String(row.name),
          image: String(row.image),
        }));
        setCategories(normalized);
      } catch (err) {
        if (!isActive) return;
        setErrorMessage(
          err instanceof Error ? err.message : 'Network error while loading campus categories.'
        );
        setCategories([]);
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    void fetchCategories();

    return () => {
      isActive = false;
    };
  }, [reloadKey]);

  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  const trimmedQuery = searchQuery.trim();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Header with brand identity and campus location row */}
        <View style={styles.header}>
          <View style={styles.headerTopRow}>
            <View style={styles.brandBlock}>
              <Text style={styles.appName}>CampusStore</Text>
              <Text style={styles.tagline}>Ready for your next class</Text>
            </View>
            <View style={styles.locationBadge}>
              <Text style={styles.locationLabel}>CAMPUS</Text>
              <Text style={styles.locationText}>SST1</Text>
            </View>
          </View>
        </View>

        {/* Controlled search input with conditional Clear button */}
        <View style={styles.searchSection}>
          <View style={styles.searchRow}>
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search notebooks, snacks, bottles, study gear..."
              placeholderTextColor={NeoColors.inkSubtle}
              accessibilityLabel="Search campus essentials"
            />
            {searchQuery.length > 0 && (
              <Pressable
                onPress={() => setSearchQuery('')}
                accessibilityRole="button"
                accessibilityLabel="Clear search query"
                style={({ pressed }) => [styles.clearButton, pressed && styles.clearButtonPressed]}>
                <Text style={styles.clearButtonText}>Clear</Text>
              </Pressable>
            )}
          </View>

          {trimmedQuery.length > 0 && (
            <View style={styles.searchPreview}>
              <Text style={styles.searchPreviewText}>Searching for: {trimmedQuery}</Text>
            </View>
          )}
        </View>

        {/* Shop by Category grid */}
        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionIntro}>
            Tap a campus category to explore student essentials for classes, study nights, and
            hostel living.
          </Text>

          {loading ? (
            <View style={styles.stateBox} accessibilityLiveRegion="polite">
              <ActivityIndicator size="small" color={NeoColors.ink} />
              <Text style={styles.stateTitle}>Loading campus categories...</Text>
            </View>
          ) : errorMessage ? (
            <View style={styles.stateBox}>
              <Text style={styles.stateTitle}>Could not load categories</Text>
              <Text style={styles.stateMessage}>{errorMessage}</Text>
              <Pressable
                onPress={() => setReloadKey((count) => count + 1)}
                accessibilityRole="button"
                accessibilityLabel="Retry loading categories"
                style={({ pressed }) => [styles.retryButton, pressed && styles.clearButtonPressed]}>
                <Text style={styles.retryButtonText}>Retry</Text>
              </Pressable>
            </View>
          ) : categories.length === 0 ? (
            <View style={styles.stateBox}>
              <Text style={styles.stateTitle}>No categories available</Text>
              <Text style={styles.stateMessage}>
                The campus catalogue has no categories right now. Check back soon.
              </Text>
            </View>
          ) : (
            <View style={styles.categoryGrid}>
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: NeoColors.canvas,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  header: {
    backgroundColor: NeoColors.ink,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: NeoColors.border,
    padding: 18,
    marginBottom: 16,
    shadowColor: NeoColors.border,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  brandBlock: {
    flex: 1,
  },
  appName: {
    fontSize: 26,
    fontWeight: '900',
    color: NeoColors.inkInverted,
    letterSpacing: 0.4,
  },
  tagline: {
    fontSize: 14,
    color: '#D4D4D4',
    marginTop: 4,
  },
  locationBadge: {
    backgroundColor: NeoColors.surface,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: NeoColors.surface,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: 'flex-end',
  },
  locationLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: NeoColors.inkMuted,
    letterSpacing: 1,
  },
  locationText: {
    fontSize: 13,
    fontWeight: '900',
    color: NeoColors.ink,
    marginTop: 2,
    letterSpacing: 0.4,
  },
  searchSection: {
    marginBottom: 20,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: NeoColors.surface,
    borderWidth: 2,
    borderColor: NeoColors.border,
    borderRadius: 6,
    paddingHorizontal: 12,
    gap: 8,
    shadowColor: NeoColors.border,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: NeoColors.ink,
  },
  clearButton: {
    backgroundColor: NeoColors.ink,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 4,
  },
  clearButtonPressed: {
    opacity: 0.75,
  },
  clearButtonText: {
    fontSize: 12,
    fontWeight: '800',
    color: NeoColors.inkInverted,
  },
  searchPreview: {
    marginTop: 10,
    backgroundColor: NeoColors.surface,
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1.5,
    borderColor: NeoColors.border,
  },
  searchPreviewText: {
    fontSize: 13,
    fontWeight: '700',
    color: NeoColors.ink,
  },
  categorySection: {
    backgroundColor: NeoColors.surface,
    borderRadius: 6,
    padding: 16,
    borderWidth: 2,
    borderColor: NeoColors.border,
    shadowColor: NeoColors.border,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: NeoColors.ink,
    marginBottom: 6,
    letterSpacing: 0.2,
  },
  sectionIntro: {
    fontSize: 14,
    lineHeight: 20,
    color: NeoColors.inkMuted,
    marginBottom: 16,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  stateBox: {
    backgroundColor: NeoColors.canvas,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: NeoColors.border,
    padding: 20,
    alignItems: 'center',
    gap: 8,
  },
  stateTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: NeoColors.ink,
    textAlign: 'center',
  },
  stateMessage: {
    fontSize: 13,
    lineHeight: 19,
    color: NeoColors.inkMuted,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 6,
    backgroundColor: NeoColors.ink,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 4,
  },
  retryButtonText: {
    fontSize: 13,
    fontWeight: '800',
    color: NeoColors.inkInverted,
  },
});
