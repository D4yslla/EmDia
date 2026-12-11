import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { theme } from '../../theme/theme';
import { useEmDia } from '../../context/EmDiaContext';
import { MedicineItem } from '../../components/MedicineItem';
import { PrimaryButton } from '../../components/PrimaryButton';

export default function MedicinesScreen() {
  const router = useRouter();
  const { medicines, markMedicineTaken, setMedicineStatus } = useEmDia();

  const takenCount = medicines.filter((m) => m.taken).length;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={medicines}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        renderItem={({ item }) => (
          <MedicineItem
            medicine={item}
            onMarkTaken={markMedicineTaken}
            onChangeStatus={setMedicineStatus}
          />
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Remédios</Text>
            <Text style={styles.subtitle}>
              Hoje · {takenCount} de {medicines.length} tomados
            </Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Nenhum remédio cadastrado ainda.
          </Text>
        }
        ListFooterComponent={
          <View style={styles.footer}>
            <PrimaryButton
              label="Adicionar remédio"
              color={theme.colors.greenLight}
              textColor={theme.colors.greenPrimary}
              onPress={() => router.push('/add-medicine')}
              icon={<Plus size={18} color={theme.colors.greenPrimary} />}
            />
            <Text style={styles.disclaimer}>
              Dados fictícios. O EmDia não recomenda remédios ou doses; apenas
              registra o que você informa.
            </Text>
          </View>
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
  header: {
    marginBottom: 16,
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
  emptyText: {
    textAlign: 'center',
    color: theme.colors.textSecondary,
    marginVertical: 24,
  },
  footer: {
    marginTop: 16,
    gap: 12,
  },
  disclaimer: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    lineHeight: 18,
  },
});
