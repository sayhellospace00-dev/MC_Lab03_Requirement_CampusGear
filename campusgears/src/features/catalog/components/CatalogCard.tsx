import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "@/constants/theme";
import type { Equipment } from "@/types/equipment";
import { formatMoney } from "@/utils/formatMoney";

type CatalogueCardProps = {
  equipment: Equipment;
  onAdd: (equipment: Equipment) => void;
};

export function CatalogCard({ equipment, onAdd }: CatalogueCardProps) {
  const isOutOfStock = equipment.stock <= 0;
  return (
    <View style={[styles.card, isOutOfStock && styles.outOfStock]}>
      <Image source={equipment.image} style={styles.image} resizeMode="contain"/>
      <View style={styles.body}>
        <Text style={styles.name}>{equipment.name}</Text>
        <Text style={styles.deposit}>Cọc {formatMoney(equipment.deposit)}</Text>
        <Text style={styles.stock}>Còn {equipment.stock} máy</Text>
          <Pressable
            onPress={() => onAdd(equipment)}
            disabled={isOutOfStock}
            hitSlop={8}
            style={({ pressed }) => [styles.add, pressed && styles.pressed]}
          >
            <Text style={styles.addText}>{isOutOfStock ? "Hết" : "+ Thêm"}</Text>
          </Pressable>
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
  outOfStock: { opacity: 0.45 },
  add: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 7,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.primarySoft,
  },
  pressed: { opacity: 0.5 },
  addText: { color: theme.colors.primary, fontWeight: "700" },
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
