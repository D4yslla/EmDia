import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { X, Check } from 'lucide-react-native';
import { theme } from '../theme/theme';
import { useEmDia } from '../context/EmDiaContext';
import { PrimaryButton } from '../components/PrimaryButton';

function formatTimeInput(text: string) {
  if (text.includes(':')) {
    return text.replace(/[^\d:]/g, '').slice(0, 5);
  }
  const digits = text.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}:${digits.slice(2)}`;
}

export default function AddMedicineModal() {
  const router = useRouter();
  const { addMedicine } = useEmDia();

  const [name, setName] = useState('');
  const [dose, setDose] = useState('');
  const [time, setTime] = useState('');

  function handleSave() {
    if (!name.trim() || !dose.trim() || !time.trim()) {
      Alert.alert('Campos obrigatórios', 'Preencha nome, dose e horário.');
      return;
    }

    const match = time.trim().match(/^([01]?\d|2[0-3]):([0-5]\d)$/);
    if (!match) {
      Alert.alert(
        'Horário inválido',
        'Informe um horário válido no formato HH:mm (ex.: 08:00 ou 16:30).'
      );
      return;
    }

    const normalizedTime = `${match[1].padStart(2, '0')}:${match[2]}`;
    addMedicine(name, dose, normalizedTime);
    router.back();
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text style={styles.title}>Adicionar remédio</Text>
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.closeBtn}
              accessibilityRole="button"
              accessibilityLabel="Fechar"
            >
              <X size={22} color={theme.colors.textPrimary} />
            </TouchableOpacity>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Nome do remédio</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex.: Dipirona"
              placeholderTextColor={theme.colors.textSecondary}
              value={name}
              onChangeText={setName}
              accessibilityLabel="Nome do remédio"
            />

            <Text style={styles.label}>Dose</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex.: 500 mg · 1 comprimido"
              placeholderTextColor={theme.colors.textSecondary}
              value={dose}
              onChangeText={setDose}
              accessibilityLabel="Dose do remédio"
            />

            <Text style={styles.label}>Horário (HH:mm)</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex.: 16:00"
              placeholderTextColor={theme.colors.textSecondary}
              value={time}
              onChangeText={(text) => setTime(formatTimeInput(text))}
              keyboardType="numbers-and-punctuation"
              maxLength={5}
              accessibilityLabel="Horário do remédio no formato horas e minutos"
            />

            <PrimaryButton
              label="Salvar remédio"
              onPress={handleSave}
              icon={<Check size={18} color={theme.colors.white} />}
              style={{ marginTop: 12 }}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    padding: theme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    ...theme.typography.modalTitle,
    color: theme.colors.textPrimary,
  },
  closeBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  form: {
    gap: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    marginTop: 4,
  },
  input: {
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingHorizontal: 14,
    height: 48,
    fontSize: 15,
    color: theme.colors.textPrimary,
  },
});