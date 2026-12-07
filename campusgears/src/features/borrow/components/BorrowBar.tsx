import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "@/constants/theme";
import { formatMoney } from "@/utils/formatMoney";
 
type BorrowBarProps = {
  quantity: number;
  totalPrice: number;
  onPress: () => void;
};
 
export function BorrowBar({ quantity, totalPrice, onPress }: BorrowBarProps) {
  if (quantity === 0) return null;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.bar, pressed && styles.pressed]}
    >
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{quantity}</Text>
      </View>
      <Text style={styles.label}>Xem phiếu mượn</Text>
      <Text style={styles.total}>{formatMoney(totalPrice)}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  bar: {
    position: "absolute",
    left: theme.spacing.lg,
    right: theme.spacing.lg,
    bottom: 32,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.text,
  },
  pressed: { opacity: 0.8 },
  badge: {
    minWidth: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.primary,
  },
  badgeText: { color: "#FFFFFF", fontWeight: "700" },
  label: { flex: 1, color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
  total: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
});
