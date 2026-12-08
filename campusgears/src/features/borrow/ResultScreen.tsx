import { router } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { AppButton } from "@/components/AppButton";
import { EmptyState } from "@/components/EmptyState";
import { theme } from "@/constants/theme";
import { formatMoney } from "@/utils/formatMoney";

import { useBorrow } from "./BorrowContext";
import {
  PURPOSE,
  getTotalQuantity,
  getDepositPrice,
  getServiceFee,
  getTotalPrice,
} from "./utils/borrow";

import { useBorrowStatus } from "./hooks/useBorrowStatus";
import { BorrowStatusTimeline } from "./components/BorrowStatusTimeline";

export function ResultScreen() {
  const { submittedSlip, clearSubmittedSlip } = useBorrow();
  const { stepIndex, isDone, status, countdownText } = useBorrowStatus(4, submittedSlip !== null);

  if (!submittedSlip) {
    return (
      <View style={styles.empty}>
        <EmptyState
          title="Không tìm thấy phiếu mượn"
          message="Bạn chưa gửi phiếu mượn nào."
        />
        <AppButton
          title="Về danh sách thiết bị"
          onPress={() => router.replace("/")}
        />
      </View>
    );
  }

  const { items, code, days, purpose, detail } = submittedSlip;

  const totalQuantity = getTotalQuantity(items);
  const depositPrice = getDepositPrice(items);
  const serviceFee = getServiceFee(
    purpose,
    totalQuantity,
    days
  );
  const totalPrice = getTotalPrice(items, purpose, days);

  function handleBackToCatalog() {
    clearSubmittedSlip();
    router.replace("/");
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
    >
      {/* Trạng thái */}
      <View style={styles.success}>
        <Text style={styles.successIcon}>✓</Text>
        <Text style={styles.successTitle}>
          Gửi phiếu thành công
        </Text>
        <Text style={styles.caption}>
          Phiếu mượn đã được tạo trên ứng dụng.
        </Text>
      </View>
      {/* Theo dõi trạng thái phiếu */}
      <View style={styles.card}>
        <Text style={styles.heading}>
            Trạng thái phiếu mượn
        </Text>
        <BorrowStatusTimeline stepIndex={stepIndex} />
        {!isDone ? (
            <Text style={styles.countdown}>
                Chuyển trạng thái tiếp theo sau: {countdownText}
            </Text>
            ) : (
            <Text style={styles.readyMessage}>
                Phiếu mượn đã sẵn sàng nhận thiết bị!
            </Text>
        )}
      </View>

      {/* Mã phiếu */}
      <View style={styles.card}>
        <Text style={styles.label}>MÃ PHIẾU</Text>
        <Text style={styles.code}>{code}</Text>
      </View>

      {/* Danh sách thiết bị */}
      <View style={styles.card}>
        <Text style={styles.heading}>
          Thiết bị đã đăng ký ({totalQuantity})
        </Text>

        {items.map((item) => (
          <View
            key={item.equipment.id}
            style={styles.row}
          >
            <Text style={styles.itemName}>
              {item.equipment.name}
            </Text>
            <Text style={styles.value}>
              {item.quantity} chiếc
            </Text>
          </View>
        ))}
      </View>

      {/* Thông tin mượn */}
      <View style={styles.card}>
        <Text style={styles.heading}>Thông tin mượn</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Thời gian</Text>
          <Text style={styles.value}>{days} ngày</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Mục đích</Text>
          <Text style={styles.value}>{PURPOSE[purpose]}</Text>
        </View>

        {detail ? (
          <View style={styles.detail}>
            <Text style={styles.label}>Mô tả sự kiện</Text>
            <Text style={styles.value}>{detail}</Text>
          </View>
        ) : null}
      </View>

      {/* Chi phí */}
      <View style={styles.card}>
        <Text style={styles.heading}>
          Chi tiết thanh toán
        </Text>

        <View style={styles.row}>
          <Text style={styles.label}>Tiền đặt cọc</Text>
          <Text style={styles.value}>
            {formatMoney(depositPrice)}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Phí dịch vụ</Text>
          <Text style={styles.value}>
            {serviceFee === 0
              ? "Miễn phí"
              : formatMoney(serviceFee)}
          </Text>
        </View>

        <View style={styles.separator} />

        <View style={styles.row}>
          <Text style={styles.totalLabel}>Tổng cộng</Text>
          <Text style={styles.totalPrice}>
            {formatMoney(totalPrice)}
          </Text>
        </View>
      </View>

      <AppButton
        title="Về danh sách thiết bị"
        onPress={handleBackToCatalog}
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
    gap: theme.spacing.lg,
    paddingBottom: 40,
  },

  empty: {
    flex: 1,
    justifyContent: "center",
    padding: theme.spacing.lg,
    gap: theme.spacing.lg,
    backgroundColor: theme.colors.background,
  },

  success: {
    alignItems: "center",
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.lg,
  },

  successIcon: {
    fontSize: 42,
    fontWeight: "800",
    color: theme.colors.primary,
  },

  successTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: theme.colors.text,
  },

  caption: {
    fontSize: 13,
    color: theme.colors.muted,
  },

  card: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
  },

  label: {
    fontSize: 13,
    color: theme.colors.muted,
  },

  code: {
    fontSize: 22,
    fontWeight: "800",
    color: theme.colors.primary,
  },

  heading: {
    fontSize: 16,
    fontWeight: "800",
    color: theme.colors.text,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: theme.spacing.md,
  },

  itemName: {
    flex: 1,
    fontSize: 14,
    color: theme.colors.text,
  },

  value: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.text,
    textAlign: "right",
  },

  detail: {
    gap: theme.spacing.xs,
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
  countdown: {
  fontSize: 14,
  fontWeight: "700",
  color: theme.colors.primary,
  textAlign: "center",
},

readyMessage: {
  fontSize: 14,
  fontWeight: "700",
  color: theme.colors.success,
  textAlign: "center",
},
});