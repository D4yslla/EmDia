import { Droplet } from "lucide-react-native";
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import WaterLogItem from "../components/WaterLogItem";

export default function WaterScreen() {
  const meta = 2000;

  const [registros, setRegistros] = useState([
    { id: "1", volume: 500, horario: "12:00" },
    { id: "2", volume: 200, horario: "11:00" },
    { id: "3", volume: 300, horario: "09:00" },
    { id: "4", volume: 200, horario: "07:00" },
  ]);

  const total = registros.reduce((soma, item) => soma + item.volume, 0);

  const progresso = Math.round((total / meta) * 100);

  function registrarAgua(volume: number) {
    const horario = new Date().toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });

    setRegistros((anterior) => [
      {
        id: String(anterior.length + 1),
        volume,
        horario,
      },
      ...anterior,
    ]);
  }

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.content}
      data={registros}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <View>
          <Text style={styles.titulo}>Água</Text>

          <Text style={styles.subtitulo}>Sua hidratação, no seu ritmo.</Text>

          <View style={styles.card}>
            <Droplet size={28} color="#2B74C4" />

            <Text style={styles.total}>{total.toLocaleString("pt-BR")} ml</Text>

            <Text style={styles.subtitulo}>
              Meta: {meta.toLocaleString("pt-BR")} ml
            </Text>

            <View style={styles.barra}>
              <View
                style={[
                  styles.progresso,
                  { width: `${Math.min(progresso, 100)}%` },
                ]}
              />
            </View>

            <Text style={styles.subtitulo}>{progresso}% da meta</Text>
          </View>

          <Text style={styles.secao}>Registrar água</Text>

          <View style={styles.botoes}>
            {[200, 300, 500].map((volume) => (
              <Pressable
                key={volume}
                style={styles.botao}
                accessibilityRole="button"
                accessibilityLabel={`Registrar ${volume} ml`}
                onPress={() => registrarAgua(volume)}
              >
                <Droplet size={24} color="#2B74C4" />

                <Text style={styles.textoBotao}>+{volume} ml</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.historico}>
            <Text style={styles.secao}>Histórico de hoje</Text>

            <Text style={styles.subtitulo}>{registros.length} registros</Text>
          </View>
        </View>
      }
      renderItem={({ item }) => (
        <WaterLogItem volume={item.volume} horario={item.horario} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FBFB",
  },
  content: {
    padding: 24,
    paddingTop: 50,
    paddingBottom: 40,
    maxWidth: 600,
    width: "100%",
    alignSelf: "center",
  },
  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#17333A",
  },
  subtitulo: {
    color: "#6B7B80",
    fontSize: 14,
    marginTop: 8,
  },
  card: {
    backgroundColor: "#ECF5FD",
    padding: 24,
    borderRadius: 20,
    marginTop: 24,
  },
  total: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#2B74C4",
    marginTop: 12,
  },
  barra: {
    height: 12,
    borderRadius: 10,
    backgroundColor: "#D5E5F3",
    marginTop: 20,
    overflow: "hidden",
  },
  progresso: {
    height: "100%",
    backgroundColor: "#2B74C4",
    borderRadius: 10,
  },
  secao: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#17333A",
  },
  botoes: {
    flexDirection: "row",
    gap: 10,
    marginTop: 15,
    marginBottom: 25,
  },
  botao: {
    flex: 1,
    backgroundColor: "#ECF5FD",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  textoBotao: {
    color: "#2B74C4",
    fontWeight: "bold",
    marginTop: 8,
  },
  historico: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },
});
