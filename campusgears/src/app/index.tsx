import { Text, View } from "react-native";
import { EQUIPMENTS } from "@/features/catalog/data/sample";
import { formatMoney } from "@/utils/formatMoney";

export default function Index() {
  return (
    <View style={{ flex: 1, padding: 24, gap: 8 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>
        Có {EQUIPMENTS.length} món
      </Text>
      {EQUIPMENTS.map((equipment) => (
        <Text key={equipment.id}>
          {equipment.name}: Cần cọc {formatMoney(equipment.deposit)}
        </Text>
      ))}
    </View>
  );
}

