import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { useEmDia } from '../../context/EmDiaContext';
import { WaterLogItem } from '../../components/WaterLogItem';

const SHORTCUTS = [200, 300, 500];

export default function WaterScreen() {
  const { waterTotal, waterGoal, waterLogs, addWater, removeWater } = useEmDia();
  const percent = Math.min(Math.round((waterTotal / waterGoal) * 100), 100);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={waterLogs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        renderItem={({ item }) => (<WaterLogItem item={item} onRemove={removeWater} />)}
        ListHeaderComponent={
          <View>
            <Text style={styles.title}>Água</Text>
            <Text style={styles.subtitle}>Sua hidratação, no seu ritmo.</Text>

            <View style={styles.summaryBox}>
              <Text style={styles.bigTotal}>
                {waterTotal.toLocaleString('pt-BR')} ml
              </Text>
              <Text style={styles.goalText}>
                de {waterGoal.toLocaleString('pt-BR')} ml
              </Text>
            <Text style={styles.percentText}>{percent}% da meta</Text>
            
              <View style={{
              width: '100%',
              height: 12,
              backgroundColor: '#D5E5F3',
              borderRadius: 10,
              marginTop: 12,
              overflow: 'hidden',
}}>
  <View style={{
    width: `${Math.min(percent, 100)}%`,
    height: '100%',
    backgroundColor: '#2B74C4',
    borderRadius: 10,
  }} />
</View>

            </View>

            <Text style={styles.sectionTitle}>Registrar água</Text>
            <View style={styles.shortcutsRow}>
              {SHORTCUTS.map((amount) => (
                <TouchableOpacity
                  key={amount}
                  style={styles.shortcutBtn}
                  onPress={() => addWater(amount)}
                  accessibilityRole="button"
                  accessibilityLabel={`Adicionar ${amount} ml de água`}
                >
                  <Text style={styles.shortcutText}>+{amount} ml</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.historyHeader}>
              <Text style={styles.sectionTitle}>Histórico de hoje</Text>
              <Text style={styles.countText}>
                {waterLogs.length}{' '}
                {waterLogs.length === 1 ? 'registro' : 'registros'}
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Nenhum registro de água hoje. Toque em um atalho acima para começar.
          </Text>
        }
      />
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
  },
  title: {
    ...theme.typography.screenTitle,
    color: theme.colors.textPrimary,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
  summaryBox: {
    alignItems: 'center',
    paddingVertical: 28,
    gap: 4,
  },
  bigTotal: {
    ...theme.typography.heroValue,
    color: theme.colors.bluePrimary,
  },
  goalText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  percentText: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.bluePrimary,
  },
  sectionTitle: {
    ...theme.typography.sectionTitle,
    color: theme.colors.textPrimary,
    marginBottom: 12,
  },
  shortcutsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  shortcutBtn: {
    flex: 1,
    minHeight: 48,
    backgroundColor: theme.colors.blueLight,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shortcutText: {
    color: theme.colors.bluePrimary,
    fontWeight: '600',
    fontSize: 14,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  countText: {
    fontSize: 13,
    color: theme.colors.textSecondary,
  },
  emptyText: {
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: 20,
  },
});