import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { QuantityStepper } from "@/components/QuantityStepper";
import { theme } from "@/constants/theme";
import type { BorrowItem } from "@/types/borrow";
import { formatMoney } from "@/utils/formatMoney";
import { MAX_PER_ITEM } from "../utils/borrow";
 
type BorrowItemRowProps = {
  item: BorrowItem;
  onChange: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
};
 
export function BorrowItemRow({ item, onChange, onRemove }: BorrowItemRowProps) {
  const depositPrice = item.equipment.deposit * item.quantity;
  const maxQuantity = Math.min(MAX_PER_ITEM, item.equipment.stock);

  return (
    <View style={styles.row}>
      <Image
        source={item.equipment.image}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.body}>
        <View style={styles.line}>
          <View style={styles.info}>
            <Text style={styles.name}>
              {item.equipment.name}
            </Text>

            <Text style={styles.price}>
              {formatMoney(depositPrice)}
            </Text>
          </View>

          <QuantityStepper
            value={item.quantity}
            max={maxQuantity}
            onDecrease={() => onChange(item.equipment.id, -1)}
            onIncrease={() => onChange(item.equipment.id, 1)}
          />
        </View>

        <Pressable
          onPress={() => onRemove(item.equipment.id)}
          hitSlop={8}
          style={styles.removeButton}
        >
          <Text style={styles.remove}>
            Xóa thiết bị
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
 
const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
  },

  image: {
    width: 76,
    height: 76,
    borderRadius: theme.radius.sm,
  },

  body: {
    flex: 1,
    gap: theme.spacing.sm,
  },

  line: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: theme.spacing.sm,
  },

  info: {
    flex: 1,
    gap: theme.spacing.xs,
  },

  name: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.colors.text,
  },

  price: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.colors.primary,
  },

  removeButton: {
    alignSelf: "flex-start",
  },

  remove: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.colors.danger,
  },
});