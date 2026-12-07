import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { NeoColors } from '@/constants/theme';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Explore SST1 Store</Text>
        <Text style={styles.subtitle}>
          Quick guide to SST1 campus essentials, pickup desks, and store timings.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>SST1 Pickup Desks</Text>
          <Text style={styles.cardBody}>
            • SST1 Academic Block Desk: 8:00 AM – 10:00 PM{'\n'}
            • SST1 Library Kiosk: 9:00 AM – 8:00 PM{'\n'}
            • SST1 Hostel Counter: 6:00 PM – 11:30 PM
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>About This Catalog</Text>
          <Text style={styles.cardBody}>
            CampusStore helps SST1 students check essential stationery, late-night snacks,
            hydration bottles, and study gear available across campus counters.
          </Text>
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
    paddingTop: 20,
    paddingBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: NeoColors.ink,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: NeoColors.inkMuted,
    marginBottom: 20,
  },
  card: {
    backgroundColor: NeoColors.surface,
    borderRadius: 6,
    padding: 16,
    marginBottom: 14,
    borderWidth: 2,
    borderColor: NeoColors.border,
    shadowColor: NeoColors.border,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: NeoColors.ink,
    marginBottom: 6,
  },
  cardBody: {
    fontSize: 14,
    lineHeight: 21,
    color: NeoColors.inkMuted,
  },
});
