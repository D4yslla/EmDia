import { Droplet } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  volume: number;
  horario: string;
};

export default function WaterLogItem({ volume, horario }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        <Droplet size={24} color="#2B74C4" />
      </View>

      <Text style={styles.volume}>{volume} ml</Text>

      <Text style={styles.horario}>{horario}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  icon: {
    backgroundColor: "#ECF5FD",
    padding: 10,
    borderRadius: 10,
    marginRight: 12,
  },
  volume: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: "#17333A",
  },
  horario: {
    fontSize: 14,
    color: "#6B7B80",
  },
});
