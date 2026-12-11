import React from 'react';
import { View, Text, Pressable, Alert, StyleSheet } from 'react-native';
import { Pill, Check } from 'lucide-react-native';
import { theme } from '../theme/theme';
import { Medicine } from '../context/EmDiaContext';
import { PrimaryButton } from './PrimaryButton';

interface MedicineItemProps {
  medicine: Medicine;
  onMarkTaken: (id: string) => void;
  onChangeStatus?: (id: string, taken: boolean) => void;
}

export function MedicineItem({
  medicine,
  onMarkTaken,
  onChangeStatus,
}: MedicineItemProps) {
  function handleLongPress() {
    if (!onChangeStatus) return;

    Alert.alert(
      medicine.name,
      `Status atual: ${medicine.taken ? 'Tomado' : 'Pendente'}. O que deseja fazer?`,
      [
        {
          text: 'Deixar como pendente',
          onPress: () => onChangeStatus(medicine.id, false),
        },
        {
          text: 'Marcar como tomado',
          onPress: () => onChangeStatus(medicine.id, true),
        },
        {
          text: 'Cancelar',
          style: 'cancel',
        },
      ]
    );
  }

  return (
    <Pressable
      onLongPress={handleLongPress}
      delayLongPress={350}
      accessibilityHint="Segure para escolher entre tomado ou pendente"
      style={[styles.card, medicine.taken && styles.cardTaken]}
    >
      <View style={styles.topRow}>
        <View style={[styles.iconBox, medicine.taken && styles.iconBoxTaken]}>
          <Pill size={20} color={theme.colors.greenPrimary} />
        </View>

        <View style={styles.info}>
          <Text style={styles.name}>{medicine.name}</Text>
          <Text style={styles.dose}>{medicine.dose}</Text>
          <Text style={styles.time}>{medicine.time}</Text>
        </View>

        <View
          style={[
            styles.badge,
            medicine.taken ? styles.badgeTaken : styles.badgePending,
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              medicine.taken ? styles.badgeTextTaken : styles.badgeTextPending,
            ]}
          >
            {medicine.taken ? 'Tomado' : 'Pendente'}
          </Text>
        </View>
      </View>

      {!medicine.taken && (
        <PrimaryButton
          label="Marcar como tomado"
          color={theme.colors.greenPrimary}
          onPress={() => onMarkTaken(medicine.id)}
          icon={<Check size={18} color={theme.colors.white} />}
          style={{ marginTop: 14 }}
        />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cardTaken: {
    backgroundColor: theme.colors.greenLight,
    borderColor: theme.colors.greenBorderTaken,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.greenLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxTaken: {
    backgroundColor: theme.colors.white,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    ...theme.typography.sectionTitle,
    color: theme.colors.textPrimary,
  },
  dose: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
  time: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.greenPrimary,
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgePending: {
    backgroundColor: theme.colors.badgePendingBg,
  },
  badgeTaken: {
    backgroundColor: theme.colors.greenBadgeTaken,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  badgeTextPending: {
    color: theme.colors.textSecondary,
  },
  badgeTextTaken: {
    color: theme.colors.greenPrimary,
  },
});