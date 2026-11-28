import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Explore CampusStore</Text>
        <Text style={styles.subtitle}>
          Quick guide to campus essentials, student pickup desks, and store timings.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Campus Pickup Desks</Text>
          <Text style={styles.cardBody}>
            • Student Union Courtyard: 8:00 AM – 10:00 PM{'\n'}
            • Engineering Library Kiosk: 9:00 AM – 8:00 PM{'\n'}
            • Hostel Block A Counter: 6:00 PM – 11:30 PM
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>About This Catalog</Text>
          <Text style={styles.cardBody}>
            CampusStore helps students check essential stationery, late-night snacks, hydration
            bottles, and study gear available across campus counters.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F6F8FB',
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
    fontWeight: '800',
    color: '#0F2942',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  cardBody: {
    fontSize: 14,
    lineHeight: 21,
    color: '#475569',
  },
});
