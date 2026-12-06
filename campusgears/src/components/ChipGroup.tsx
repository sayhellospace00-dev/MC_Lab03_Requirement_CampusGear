import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { theme } from "@/constants/theme";
 
type Option<T extends string> = { value: T; label: string };
 
type ChipGroupProps<T extends string> = {
  options: Option<T>[];
  selected: T;
  onSelect: (value: T) => void;
};
 
// Generic component: T tự suy ra từ options
export function ChipGroup<T extends string>({
  options,
  selected,
  onSelect,
}: ChipGroupProps<T>) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {options.map((option) => {
        const isActive = option.value === selected;
        return (
          <Pressable
            key={option.value}
            onPress={() => onSelect(option.value)}
            style={({ pressed }) => [
              styles.chip,
              isActive && styles.chipActive,
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
 
const styles = StyleSheet.create({
  row: { gap: theme.spacing.sm },
  chip: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: 9,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  chipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  pressed: { opacity: 0.6 },
  label: { color: theme.colors.text, fontWeight: "600" },
  labelActive: { color: "#FFFFFF" },
});
