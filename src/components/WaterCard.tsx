import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Droplet, Plus } from 'lucide-react-native';
import { theme } from '../theme/theme';
import { PrimaryButton } from './PrimaryButton';

interface WaterCardProps {
  total: number;
  goal: number;
  onPressRegister: () => void;
}

export function WaterCard({ total, goal, onPressRegister }: WaterCardProps) {
  const percent = Math.min(Math.round((total / goal) * 100), 100);
  const remaining = Math.max(goal - total, 0);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Droplet size={18} color={theme.colors.bluePrimary} />
        <Text style={styles.title}>Água de hoje</Text>
      </View>

      <View style={styles.valuesRow}>
        <Text style={styles.total}>{total.toLocaleString('pt-BR')}</Text>
        <Text style={styles.goal}> / {goal.toLocaleString('pt-BR')} ml</Text>
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${percent}%` }]} />
      </View>

      <Text style={styles.subtitle}>
        {remaining > 0
          ? `${percent}% da meta · faltam ${remaining.toLocaleString('pt-BR')} ml`
          : 'Meta diária atingida!'}
      </Text>

      <PrimaryButton
        label="Registrar água"
        color={theme.colors.bluePrimary}
        onPress={onPressRegister}
        icon={<Plus size={18} color={theme.colors.white} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.blueLight,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  title: {
    ...theme.typography.bodyStrong,
    color: theme.colors.bluePrimary,
  },
  valuesRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 10,
  },
  total: {
    ...theme.typography.cardValue,
    color: theme.colors.bluePrimary,
  },
  goal: {
    fontSize: 15,
    color: theme.colors.textSecondary,
  },
  progressTrack: {
    height: 6,
    backgroundColor: theme.colors.blueTrack,
    borderRadius: theme.radius.full,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.bluePrimary,
    borderRadius: theme.radius.full,
  },
  subtitle: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginBottom: 16,
  },
});