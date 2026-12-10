import { View, Text, StyleSheet } from 'react-native';
import { Droplet } from 'lucide-react-native';
import { PrimaryButton } from './PrimaryButton';

type Props = {
  total: number;
  goal: number;
  onAddWater: () => void;
};

export function WaterCard({ total, goal, onAddWater }: Props) {
  const porcentagem = Math.min((total / goal) * 100, 100);
  const falta = Math.max(goal - total, 0);

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Droplet size={19} color="#2B74C4" />
        <Text style={styles.title}>Água de hoje</Text>
      </View>

      <View style={styles.values}>
        <Text style={styles.total}>
          {total.toLocaleString('pt-BR')}
        </Text>

        <Text style={styles.goal}>
          / {goal.toLocaleString('pt-BR')} ml
        </Text>
      </View>

      <Text style={styles.description}>
        {Math.round(porcentagem)}% da meta · faltam{' '}
        {falta.toLocaleString('pt-BR')} ml
      </Text>

      <PrimaryButton
        title="+  Registrar água"
        color="#2B74C4"
        onPress={onAddWater}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ECF5FD',
    padding: 15,
    borderRadius: 16,
    gap: 12,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  title: {
    color: '#2B74C4',
    fontSize: 14,
    fontWeight: '600',
  },
  values: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 5,
  },
  total: {
    color: '#2B74C4',
    fontSize: 27,
    fontWeight: '700',
  },
  goal: {
    color: '#6B7B80',
    fontSize: 13,
  },
  description: {
    color: '#6B7B80',
    fontSize: 11,
  },
});