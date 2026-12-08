import { router } from "expo-router";
import { submitBorrowSlip } from "./services/borrowService";
import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, View, } from "react-native";
import { AppButton } from "@/components/AppButton";
import { EmptyState } from "@/components/EmptyState";
import { QuantityStepper } from "@/components/QuantityStepper";
import { ChipGroup } from "@/components/ChipGroup";
import { theme } from "@/constants/theme";
import { formatMoney } from "@/utils/formatMoney";
import { useBorrow } from "./BorrowContext";
import { BorrowItemRow } from "./components/BorrowItemRow";
import type { Purpose } from "@/types/borrow";

const PURPOSE_OPTIONS = [
  { value: "course", label: "Môn học" },
  { value: "project", label: "Đồ án" },
  { value: "event", label: "Sự kiện" },
] satisfies { value: Purpose; label: string }[];

export function SlipScreen() {
  const {
    items,
    purpose,
    days,
    totalQuantity,
    depositPrice,
    serviceFee,
    totalPrice,
    setPurpose,
    setDays,
    change,
    remove,
    completeSubmission,
  } = useBorrow();

  const [detail, setDetail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEvent = purpose === "event";
  const isDetailValid = !isEvent || detail.trim().length >= 10;

  async function handleSubmit() {
    if (items.length === 0 || isSubmitting) return;

    if (!isDetailValid) {
      Alert.alert(
        "Thông tin chưa hợp lệ",
        "Mô tả sự kiện cần có ít nhất 10 ký tự."
      );
      return;
    }

    try {
      setIsSubmitting(true);

      const slip = await submitBorrowSlip({
        items,
        days,
        purpose,
        detail: isEvent ? detail.trim() : undefined,
        summary: `Tổng cộng: ${formatMoney(totalPrice)}`,
      });

      completeSubmission(slip);
      router.replace("/result");
    } catch (error) {
      Alert.alert(
        "Không thể gửi phiếu",
        error instanceof Error
          ? error.message
          : "Đã xảy ra lỗi. Vui lòng thử lại."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <View style={styles.empty}>
        <EmptyState
          title="Phiếu mượn đang trống"
          message="Hãy quay lại Catalogue để chọn thiết bị."
        />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      {/* Danh sách thiết bị */}
      <View style={styles.section}>
        <Text style={styles.heading}>
          Thiết bị đã chọn ({totalQuantity})
        </Text>

        <View style={styles.items}>
          {items.map((item) => (
            <BorrowItemRow
              key={item.equipment.id}
              item={item}
              onChange={change}
              onRemove={remove}
            />
          ))}
        </View>
      </View>

      {/* Số ngày mượn */}
      <View style={styles.section}>
        <Text style={styles.heading}>Thời gian mượn</Text>

        <View style={styles.optionCard}>
          <View style={styles.optionInfo}>
            <Text style={styles.optionTitle}>
              Số ngày mượn
            </Text>
            <Text style={styles.caption}>
              Tối thiểu 1 ngày
            </Text>
          </View>

          <QuantityStepper
            value={days}
            max={365}
            onDecrease={() => setDays(days - 1)}
            onIncrease={() => setDays(days + 1)}
          />
        </View>
      </View>

      {/* Mục đích mượn */}
      <View style={styles.section}>
        <Text style={styles.heading}>Mục đích mượn</Text>

        <ChipGroup
          options={PURPOSE_OPTIONS}
          selected={purpose}
          onSelect={setPurpose}
        />

        {isEvent && (
          <View style={styles.detailBox}>
            <Text style={styles.optionTitle}>
              Mô tả sự kiện
            </Text>

            <TextInput
              value={detail}
              onChangeText={setDetail}
              placeholder="Nhập thông tin về sự kiện..."
              placeholderTextColor={theme.colors.muted}
              multiline
              textAlignVertical="top"
              style={styles.input}
            />

            <Text
              style={[
                styles.caption,
                !isDetailValid && styles.error,
              ]}
            >
              {detail.trim().length}/10 ký tự tối thiểu
            </Text>
          </View>
        )}
      </View>

      {/* Chi phí */}
      <View style={styles.section}>
        <Text style={styles.heading}>Chi tiết thanh toán</Text>

        <View style={styles.summary}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              Tiền đặt cọc
            </Text>
            <Text style={styles.summaryValue}>
              {formatMoney(depositPrice)}
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              Phí dịch vụ
            </Text>
            <Text style={styles.summaryValue}>
              {serviceFee === 0
                ? "Miễn phí"
                : formatMoney(serviceFee)}
            </Text>
          </View>

          <View style={styles.separator} />

          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>
              Tổng cộng
            </Text>
            <Text style={styles.totalPrice}>
              {formatMoney(totalPrice)}
            </Text>
          </View>

          <Text style={styles.caption}>
            Phí dịch vụ: 5.000đ/thiết bị/ngày.
            Mục đích môn học được miễn phí.
          </Text>
        </View>
      </View>

      {/* Nút gửi phiếu */}
      <AppButton
        title={isSubmitting ? "Đang gửi..." : "Gửi phiếu mượn"}
        onPress={handleSubmit}
        disabled={!isDetailValid || isSubmitting}
      />
    </ScrollView>
  );
}

 
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  content: {
    padding: theme.spacing.lg,
    gap: theme.spacing.xl,
    paddingBottom: 40,
  },

  empty: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: theme.colors.background,
  },

  section: {
    gap: theme.spacing.md,
  },

  heading: {
    fontSize: 17,
    fontWeight: "800",
    color: theme.colors.text,
  },

  items: {
    gap: theme.spacing.md,
  },

  optionCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: theme.spacing.lg,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
  },

  optionInfo: {
    gap: theme.spacing.xs,
  },

  optionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: theme.colors.text,
  },

  caption: {
    fontSize: 12,
    color: theme.colors.muted,
  },

  detailBox: {
    padding: theme.spacing.lg,
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
  },

  input: {
    minHeight: 90,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    color: theme.colors.text,
    fontSize: 14,
  },

  error: {
    color: theme.colors.danger,
  },

  summary: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: theme.spacing.sm,
  },

  summaryLabel: {
    fontSize: 14,
    color: theme.colors.muted,
  },

  summaryValue: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.text,
  },

  separator: {
    height: 1,
    backgroundColor: theme.colors.border,
  },

  totalLabel: {
    fontSize: 16,
    fontWeight: "800",
    color: theme.colors.text,
  },

  totalPrice: {
    fontSize: 19,
    fontWeight: "800",
    color: theme.colors.primary,
  },
});