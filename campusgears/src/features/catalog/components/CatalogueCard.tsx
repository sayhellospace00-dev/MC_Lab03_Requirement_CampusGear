import { Image, StyleSheet, Text, View } from "react-native";
import { theme } from "@/constants/theme";
import type { Equipment } from "@/types/equipment";
import { formatMoney } from "@/utils/formatMoney";

type CatalogueCardProps = {
  equipment: Equipment;
};

export function CatalogueCard({ equipment }: CatalogueCardProps) {
  return (
    <View style={styles.card}>
      <Image source={equipment.image} style={styles.image} resizeMode="contain"/>
      <View style={styles.body}>
        <Text style={styles.name}>{equipment.name}</Text>
        <Text style={styles.deposit}>Cọc {formatMoney(equipment.deposit)}</Text>
        <Text style={styles.stock}>Còn {equipment.stock} máy</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    overflow: "hidden",
    // Shadow: iOS dùng shadow*, Android dùng elevation
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  image: { width: "100%", height: 120, borderRadius: theme.radius.sm },
  body: { padding: theme.spacing.md, gap: theme.spacing.xs, },
  name: {
    fontSize: 15,
    fontWeight: "700",
    color: theme.colors.text,
  },
  deposit: { fontSize: 14, fontWeight: "700", color: theme.colors.primary },
  stock: { fontSize: 13, color: theme.colors.muted },
});
