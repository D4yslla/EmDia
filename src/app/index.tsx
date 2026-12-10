import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, StatusBar } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Pill, Check, House, Droplet } from 'lucide-react-native';

import { WaterCard } from '../components/WaterCard';
import { PrimaryButton } from '../components/PrimaryButton';

export default function Index() {
  const [water, setWater] = useState(1200);
  const [medicineTaken, setMedicineTaken] = useState(false);

  function addWater() {
    setWater(water + 200);
  }

  function takeMedicine() {
    setMedicineTaken(true);
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <Text style={styles.brand}>EmDia</Text>
            <Text style={styles.date}>Ter, 18 nov</Text>
          </View>

          <Text style={styles.greeting}>Olá, Marina ☀︎︎</Text>

          <Text style={styles.subtitle}>
            Um cuidado de cada vez.
          </Text>
        </View>

        <WaterCard
          total={water}
          goal={2000}
          onAddWater={addWater}
        />

        <View style={styles.medicineSection}>
          <Text style={styles.sectionTitle}>
            Próximo remédio
          </Text>

          <View style={styles.medicineCard}>
            <View style={styles.medicineInfo}>
              <View style={styles.pillIcon}>
                <Pill size={20} color="#1F7F76" />
              </View>

              <View style={styles.medicineDetails}>
                <Text style={styles.medicineName}>
                  Losartana
                </Text>

                <Text style={styles.medicineDescription}>
                  50 mg · 1 comprimido
                </Text>

                <Text style={styles.medicineTime}>
                  14:00
                </Text>
              </View>

              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>
                  {medicineTaken ? 'Tomado' : 'Pendente'}
                </Text>
              </View>
            </View>

            {!medicineTaken && (
              <PrimaryButton
                title="✓  Marcar como tomado"
                onPress={takeMedicine}
              />
            )}
          </View>
        </View>

        <View style={styles.footer}>
          <Check size={17} color="#17333A" />

          <Text style={styles.footerText}>
            Metas e horários informados por você.
            {'\n'}
            Seus registros, todos em um só lugar.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.bottomNavigation}>
        <View style={[styles.navItem, styles.selectedNav]}>
          <House size={19} color="#1F7F76" />
          <Text style={styles.selectedNavText}>Início</Text>
        </View>

        <View style={styles.navItem}>
          <Droplet size={19} color="#6B7B80" />
          <Text style={styles.navText}>Água</Text>
        </View>

        <View style={styles.navItem}>
          <Pill size={19} color="#6B7B80" />
          <Text style={styles.navText}>Remédios</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FBFB',
  },
  content: {
    padding: 20,
    gap: 20,
  },
  header: {
    gap: 5,
  },
  brandRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    color: '#1F7F76',
    fontSize: 14,
    fontWeight: '700',
  },
  date: {
    color: '#6B7B80',
    fontSize: 11,
  },
  greeting: {
    color: '#17333A',
    fontSize: 23,
    fontWeight: '700',
  },
  subtitle: {
    color: '#6B7B80',
    fontSize: 13,
  },
  medicineSection: {
    gap: 10,
  },
  sectionTitle: {
    color: '#17333A',
    fontSize: 15,
    fontWeight: '700',
  },
  medicineCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4EBED',
    borderRadius: 15,
    padding: 12,
    gap: 12,
  },
  medicineInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
  },
  pillIcon: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: '#E8F3F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  medicineDetails: {
    flex: 1,
    gap: 3,
  },
  medicineName: {
    color: '#17333A',
    fontSize: 13,
    fontWeight: '700',
  },
  medicineDescription: {
    color: '#6B7B80',
    fontSize: 11,
  },
  medicineTime: {
    color: '#1F7F76',
    fontSize: 11,
    fontWeight: '600',
  },
  statusBadge: {
    backgroundColor: '#EDF3F4',
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    color: '#6B7B80',
    fontSize: 9,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  footerText: {
    color: '#6B7B80',
    fontSize: 10,
    lineHeight: 15,
  },
  bottomNavigation: {
    height: 66,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  navItem: {
    flex: 1,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  selectedNav: {
    backgroundColor: '#E8F3F1',
    borderRadius: 11,
  },
  navText: {
    color: '#6B7B80',
    fontSize: 10,
  },
  selectedNavText: {
    color: '#1F7F76',
    fontSize: 10,
    fontWeight: '600',
  },
});