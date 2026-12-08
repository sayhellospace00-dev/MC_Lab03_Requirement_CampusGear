import { StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";
import { STATUS_STEPS } from "../hooks/useBorrowStatus";

type BorrowStatusTimelineProps = {
  stepIndex: number;
};

export function BorrowStatusTimeline({
  stepIndex,
}: BorrowStatusTimelineProps) {
  return (
    <View style={styles.box}>
      {STATUS_STEPS.map((step, index) => {
        const isReached = index <= stepIndex;

        return (
          <View key={step.value} style={styles.row}>
            <View
              style={[
                styles.dot,
                isReached && styles.dotActive,
              ]}
            >
              <Text style={styles.number}>
                {isReached ? "✓" : index + 1}
              </Text>
            </View>

            <Text
              style={[
                styles.label,
                isReached && styles.labelActive,
              ]}
            >
              {step.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    gap: theme.spacing.lg,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
  },

  dot: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.border,
  },

  dotActive: {
    backgroundColor: theme.colors.success,
  },

  number: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  label: {
    fontSize: 15,
    color: theme.colors.muted,
  },

  labelActive: {
    color: theme.colors.text,
    fontWeight: "700",
  },
});