import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "@/constants/theme";
 
type QuantityStepperProps = {
  value: number;
  onDecrease: () => void;
  onIncrease: () => void;
  max?: number;
};
 
export function QuantityStepper({
  value,
  onDecrease,
  onIncrease,
  max = 10,
}: QuantityStepperProps) {
  const isMax = value >= max;
  return (
    <View style={styles.row}>
      <Pressable onPress={onDecrease} hitSlop={6} style={styles.button}>
        <Text style={styles.sign}>−</Text>
      </Pressable>
      <Text style={styles.value}>{value}</Text>
      <Pressable
        onPress={onIncrease}
        disabled={isMax}
        hitSlop={6}
        style={[styles.button, isMax && styles.disabled]}
      >
        <Text style={styles.sign}>+</Text>
      </Pressable>
    </View>
  );
}
 
const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: theme.spacing.sm },
  button: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.primarySoft,
  },
  disabled: { opacity: 0.3 },
  sign: { fontSize: 18, fontWeight: "700", color: theme.colors.primary },
  value: { minWidth: 24, textAlign: "center", fontSize: 16, fontWeight: "700" },
});
