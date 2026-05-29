import { StatusBar } from 'expo-status-bar';
import {
  Linking,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const lessons = [
  {
    id: 'basic-step',
    level: 'Başlangıç',
    title: 'Basic Step',
    rhythm: 'Rock step • Triple step • Triple step',
    focus: 'Ağırlık transferi, bounce ve ritmi kaybetmeden küçük adımlar.',
    minutes: 8,
    videoTitle: 'Swing Basic: Rock Step/Triple Step',
    videoUrl: 'https://www.youtube.com/watch?v=vMqLt2lU6tE',
  },
  {
    id: 'inside-turn',
    level: 'Başlangıç',
    title: 'Inside Turn',
    rhythm: '1-2 • 3&4 • 5&6',
    focus: 'Lead/follow bağlantısı, dönüş hazırlığı ve çizgiyi koruma.',
    minutes: 10,
    videoTitle: 'Beginner Smooth Swing Lesson: Basic Step, Rotation, Inside Turn',
    videoUrl: 'https://www.youtube.com/watch?v=Z-rf5uLwaJc',
  },
  {
    id: 'send-out',
    level: 'Orta',
    title: 'Send Out',
    rhythm: 'Rock step ile açıl • triple ile uzaklaş • triple ile yerleş',
    focus: 'El bağlantısını germeden mesafe yaratma.',
    minutes: 12,
    videoTitle: 'Lindy Hop beginner class: 8 Count, basics and send outs',
    videoUrl: 'https://www.youtube.com/watch?v=OnrIC3wD-xg',
  },
];

const practicePlan = [
  'Ritmi alkışla: 1-2, 3&4, 5&6',
  'Figürü tek başına 5 tekrar yap',
  'Partnerle yavaş tempo 5 tekrar yap',
  'Müzikle 1 dakika akışa bağla',
];

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.kicker}>Swing Academy</Text>
          <Text style={styles.title}>Swing figürlerini adım adım öğrenin</Text>
          <Text style={styles.subtitle}>
            Lindy Hop / East Coast temelli kısa dersler, ritim ipuçları ve pratik planları.
          </Text>
          <TouchableOpacity style={styles.primaryButton} activeOpacity={0.85}>
            <Text style={styles.primaryButtonText}>İlk derse başla</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Bugünün dersleri</Text>
          <Text style={styles.sectionHint}>3 kısa figür</Text>
        </View>

        {lessons.map((lesson) => (
          <View key={lesson.id} style={styles.card}>
            <View style={styles.cardTopRow}>
              <Text style={styles.level}>{lesson.level}</Text>
              <Text style={styles.minutes}>{lesson.minutes} dk</Text>
            </View>
            <Text style={styles.cardTitle}>{lesson.title}</Text>
            <Text style={styles.rhythm}>{lesson.rhythm}</Text>
            <Text style={styles.focus}>{lesson.focus}</Text>
            <TouchableOpacity
              style={styles.videoButton}
              activeOpacity={0.85}
              onPress={() => Linking.openURL(lesson.videoUrl)}
            >
              <Text style={styles.videoButtonLabel}>YouTube dersi</Text>
              <Text style={styles.videoButtonTitle}>{lesson.videoTitle}</Text>
            </TouchableOpacity>
          </View>
        ))}

        <View style={styles.practiceCard}>
          <Text style={styles.practiceTitle}>Pratik akışı</Text>
          {practicePlan.map((item, index) => (
            <View key={item} style={styles.practiceItem}>
              <Text style={styles.practiceNumber}>{index + 1}</Text>
              <Text style={styles.practiceText}>{item}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#111827',
  },
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: '#F8F2E8',
  },
  hero: {
    backgroundColor: '#111827',
    borderRadius: 28,
    padding: 24,
    marginBottom: 26,
    overflow: 'hidden',
  },
  kicker: {
    color: '#FBBF24',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '900',
    marginBottom: 12,
  },
  subtitle: {
    color: '#D1D5DB',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 22,
  },
  primaryButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#EF4444',
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderRadius: 999,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#1F2937',
    fontSize: 22,
    fontWeight: '900',
  },
  sectionHint: {
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#F3E3C7',
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  level: {
    color: '#B45309',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: '900',
    overflow: 'hidden',
  },
  minutes: {
    color: '#6B7280',
    fontSize: 13,
    fontWeight: '700',
  },
  cardTitle: {
    color: '#111827',
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 8,
  },
  rhythm: {
    color: '#EF4444',
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 8,
  },
  focus: {
    color: '#4B5563',
    fontSize: 15,
    lineHeight: 22,
  },
  videoButton: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
    borderWidth: 1,
    borderRadius: 16,
    marginTop: 14,
    padding: 14,
  },
  videoButtonLabel: {
    color: '#DC2626',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.8,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  videoButtonTitle: {
    color: '#7F1D1D',
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 19,
  },
  practiceCard: {
    backgroundColor: '#1F2937',
    borderRadius: 24,
    padding: 20,
    marginTop: 8,
  },
  practiceTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 14,
  },
  practiceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  practiceNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FBBF24',
    color: '#111827',
    textAlign: 'center',
    lineHeight: 30,
    fontWeight: '900',
    marginRight: 12,
  },
  practiceText: {
    color: '#E5E7EB',
    flex: 1,
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '600',
  },
});
