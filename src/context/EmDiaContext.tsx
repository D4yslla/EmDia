import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface WaterLog {
  id: string;
  amount: number;
  time: string;
}

export interface Medicine {
  id: string;
  name: string;
  dose: string;
  time: string;
  taken: boolean;
}

interface EmDiaContextData {
  waterGoal: number;
  waterTotal: number;
  waterLogs: WaterLog[];
  medicines: Medicine[];
  addWater: (amount: number) => void;
  removeWater: (id: string) => void;
  markMedicineTaken: (id: string) => void;
  setMedicineStatus: (id: string, taken: boolean) => void;
  addMedicine: (name: string, dose: string, time: string) => void;
  isLoading: boolean;
}

const STORAGE_KEY = '@emdia:data_v1';
const WATER_GOAL = 2000;

const INITIAL_WATER: WaterLog[] = [
  { id: '1', amount: 500, time: '12:00' },
  { id: '2', amount: 200, time: '11:00' },
  { id: '3', amount: 300, time: '09:00' },
  { id: '4', amount: 200, time: '07:00' },
];

const INITIAL_MEDICINES: Medicine[] = [
  { id: '1', name: 'Vitamina D', dose: '1.000 UI · 1 cápsula', time: '08:00', taken: true },
  { id: '2', name: 'Losartana', dose: '50 mg · 1 comprimido', time: '14:00', taken: false },
  { id: '3', name: 'Metformina', dose: '500 mg · 1 comprimido', time: '20:00', taken: false },
];

function getTodayDateString() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function getCurrentTimeString() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

const EmDiaContext = createContext<EmDiaContextData>({} as EmDiaContextData);

export function EmDiaProvider({ children }: { children: React.ReactNode }) {
  const [waterLogs, setWaterLogs] = useState<WaterLog[]>(INITIAL_WATER);
  const [medicines, setMedicines] = useState<Medicine[]>(INITIAL_MEDICINES);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        const today = getTodayDateString();

        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.date === today) {
            setWaterLogs(parsed.waterLogs);
            setMedicines(parsed.medicines);
          } else {
            const resetMeds = (parsed.medicines as Medicine[]).map((m) => ({
              ...m,
              taken: false,
            }));
            setWaterLogs([]);
            setMedicines(resetMeds);
          }
        }
      } catch (error) {
        console.log('Erro ao carregar dados:', error);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  useEffect(() => {
    if (isLoading) return;
    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        date: getTodayDateString(),
        waterLogs,
        medicines,
      })
    ).catch((err) => console.log('Erro ao salvar:', err));
  }, [waterLogs, medicines, isLoading]);

  const waterTotal = waterLogs.reduce((acc, item) => acc + item.amount, 0);

  function addWater(amount: number) {
    const newLog: WaterLog = {
      id: String(Date.now()),
      amount,
      time: getCurrentTimeString(),
    };
    setWaterLogs((prev) => [newLog, ...prev]);
  }

  function removeWater(id: string) {
    setWaterLogs((prev) => prev.filter((item) => item.id !== id));
  }

  function setMedicineStatus(id: string, taken: boolean) {
    setMedicines((prev) =>
      prev.map((med) => (med.id === id ? { ...med, taken } : med))
    );
  }

  function markMedicineTaken(id: string) {
    setMedicineStatus(id, true);
  }

  function addMedicine(name: string, dose: string, time: string) {
    const newMed: Medicine = {
      id: String(Date.now()),
      name: name.trim(),
      dose: dose.trim(),
      time: time.trim(),
      taken: false,
    };
    setMedicines((prev) =>
      [...prev, newMed].sort((a, b) => a.time.localeCompare(b.time))
    );
  }

  return (
    <EmDiaContext.Provider
      value={{
        waterGoal: WATER_GOAL,
        waterTotal,
        waterLogs,
        medicines: [...medicines].sort((a, b) => a.time.localeCompare(b.time)),
        addWater,
        removeWater,
        markMedicineTaken,
        setMedicineStatus,
        addMedicine,
        isLoading,
      }}
    >
      {children}
    </EmDiaContext.Provider>
  );
}

export function useEmDia() {
  return useContext(EmDiaContext);
}
