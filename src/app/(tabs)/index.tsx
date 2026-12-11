import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Sun, Check } from 'lucide-react-native';
import { theme } from '../../theme/theme';
import { useEmDia } from '../../context/EmDiaContext';
import { WaterCard } from '../../components/WaterCard';
import { MedicineItem } from '../../components/MedicineItem';

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MONTHS = [
  'jan', 'fev', 'mar', 'abr', 'mai', 'jun',
  'jul', 'ago', 'set', 'out', 'nov', 'dez',
];

function formatToday() {
  const now = new Date();
  return `${WEEKDAYS[now.getDay()]}, ${now.getDate()} ${MONTHS[now.getMonth()]}`;
}

export default function HomeScreen() {
  const router = useRouter();
  const { waterTotal, waterGoal, medicines, markMedicineTaken } = useEmDia();

  const nextMedicine = medicines.find((m) => !m.taken);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.brand}>EmDia</Text>
          <Text style={styles.date}>{formatToday()}</Text>
        </View>

        <View style={styles.greetingRow}>
          <Text style={styles.greeting}>Olá, Marina</Text>
          <Sun size={24} color={theme.colors.textPrimary} />
        </View>
        <Text style={styles.tagline}>Um cuidado de cada vez.</Text>

        <WaterCard
          total={waterTotal}
          goal={waterGoal}
          onPressRegister={() => router.push('/water')}
        />

        <Text style={styles.sectionTitle}>Próximo remédio</Text>

        {nextMedicine ? (
          <MedicineItem
            medicine={nextMedicine}
            onMarkTaken={markMedicineTaken}
          />
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>
              Tudo certo por hoje! Nenhum remédio pendente.
            </Text>
          </View>
        )}

        <View style={styles.footer}>
          <Check size={16} color={theme.colors.textPrimary} />
          <Text style={styles.footerText}>
            Metas e horários informados por você.{'\n'}
            Seus registros, todos em um só lugar.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.lg,
    gap: 16,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    ...theme.typography.sectionTitle,
    color: theme.colors.greenPrimary,
  },
  date: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: -6,
  },
  greeting: {
    ...theme.typography.screenTitle,
    color: theme.colors.textPrimary,
  },
  tagline: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginTop: -12,
    marginBottom: 4,
  },
  sectionTitle: {
    ...theme.typography.sectionTitle,
    color: theme.colors.textPrimary,
    marginTop: 4,
  },
  emptyCard: {
    backgroundColor: theme.colors.greenLight,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    alignItems: 'center',
  },
  emptyText: {
    color: theme.colors.greenPrimary,
    fontWeight: '600',
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
    alignItems: 'flex-start',
  },
  footerText: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    lineHeight: 18,
    flex: 1,
  },
});
