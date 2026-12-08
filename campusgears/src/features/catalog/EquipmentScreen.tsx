
import { useLocalSearchParams, router } from "expo-router";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { AppButton } from "@/components/AppButton";
import { theme } from "@/constants/theme";
import { useBorrow } from "@/features/borrow/BorrowContext";
import {
  MAX_PER_ITEM,
  MAX_PER_SLIP,
} from "@/features/borrow/utils/borrow";

import type { Equipment } from "@/types/equipment";
import { EQUIPMENTS } from "./data/sample";
import { formatMoney } from "@/utils/formatMoney";

const CATEGORY_LABELS = {
  board: "Mạch",
  mobile: "Di động, VR",
  media: "Ảnh, âm thanh",
};

export function EquipmentScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { items, add, totalQuantity } = useBorrow();

  const equipment = EQUIPMENTS.find(
    (item) => item.id === id
  );
  
  if (!equipment) {
    return (
    <View style={styles.center}>
      <Text style={styles.name}>Không tìm thấy thiết bị</Text>
      <AppButton
        title="Quay lại"
        onPress={() => router.back()}
      />
    </View>
    );
    }
  const selectedEquipment: Equipment = equipment;

  const isSoldOut = equipment.stock <= 0;

  const borrowedItem = items.find(
    (item) => item.equipment.id === equipment.id
  );

  const currentQuantity = borrowedItem?.quantity ?? 0;

  const maxQuantity = Math.min(
    MAX_PER_ITEM,
    equipment.stock
  );

  const isLimitReached =
    currentQuantity >= maxQuantity ||
    totalQuantity >= MAX_PER_SLIP;

  function handleAdd() {
    if (isSoldOut) {
      Alert.alert("Hết thiết bị", "Thiết bị hiện không còn trong kho.");
      return;
    }

    if (isLimitReached) {
      Alert.alert(
        "Đã đạt giới hạn",
        "Bạn đã đạt giới hạn mượn thiết bị."
      );
      return;
    }

    add(selectedEquipment);

    Alert.alert(
      "Thành công",
      "Đã thêm thiết bị vào phiếu mượn."
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={equipment.image}
          style={styles.image}
          resizeMode="contain"
        />

        <View style={styles.titleRow}>
          <Text style={styles.name}>{equipment.name}</Text>
        </View>

        <Text style={styles.category}>
          {CATEGORY_LABELS[equipment.category]}
        </Text>

        <View style={styles.stockRow}>
          <View
            style={[
              styles.stockDot,
              isSoldOut && styles.soldOutDot,
            ]}
          />
          <Text
            style={[
              styles.stockText,
              isSoldOut && styles.soldOutText,
            ]}
          >
            {isSoldOut
              ? "Đã hết thiết bị"
              : `Còn ${equipment.stock} thiết bị`}
          </Text>
        </View>

        <View style={styles.depositCard}>
          <Text style={styles.label}>Tiền đặt cọc</Text>
          <Text style={styles.price}>
            {formatMoney(equipment.deposit)}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Mô tả thiết bị</Text>
          <Text style={styles.description}>
            {equipment.description}
          </Text>
        </View>

        {equipment.accessories && (
          <View style={styles.section}>
            <Text style={styles.label}>Phụ kiện đi kèm</Text>
            <Text style={styles.description}>
              {equipment.accessories}
            </Text>
          </View>
        )}

        {currentQuantity > 0 && (
          <Text style={styles.selectedText}>
            Đã có {currentQuantity} thiết bị này trong phiếu mượn.
          </Text>
        )}
      </ScrollView>

      <View style={styles.bottomBar}>
        <AppButton
          title={
            isSoldOut
              ? "Đã hết thiết bị"
              : isLimitReached
                ? "Đã đạt giới hạn"
                : "Thêm vào phiếu mượn"
          }
          onPress={handleAdd}
          disabled={isSoldOut || isLimitReached}
        />

        <AppButton
          title={`Xem phiếu mượn (${totalQuantity})`}
          onPress={() => router.push("/slip")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    paddingBottom: 30,
  },
  image: {
    width: "100%",
    height: 250,
    borderRadius: theme.radius.md,
    backgroundColor: "#FFFFFF",
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: {
    fontSize: 24,
    fontWeight: "800",
    color: theme.colors.text,
  },
  category: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.primary,
  },
  stockRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stockDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#22A06B",
  },
  soldOutDot: {
    backgroundColor: "#D9534F",
  },
  stockText: {
    fontSize: 14,
    color: "#22A06B",
  },
  soldOutText: {
    color: "#D9534F",
  },
  depositCard: {
    padding: theme.spacing.lg,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.primarySoft,
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: "700",
    color: theme.colors.text,
  },
  price: {
    fontSize: 22,
    fontWeight: "800",
    color: theme.colors.primary,
  },
  section: {
    gap: 8,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: theme.colors.muted,
  },
  selectedText: {
    fontSize: 13,
    color: theme.colors.primary,
    fontWeight: "600",
  },
  bottomBar: {
    padding: theme.spacing.lg,
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
});
