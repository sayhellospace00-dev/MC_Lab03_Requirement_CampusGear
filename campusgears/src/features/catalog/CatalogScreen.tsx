import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { AppButton } from "@/components/AppButton";
import { EmptyState } from "@/components/EmptyState";
import { ChipGroup } from "@/components/ChipGroup";
import { SearchBar } from "@/components/SearchBar";
import { CATEGORIES, type CategoryFilter } from "@/constants/categories";
import { theme } from "@/constants/theme";
import { BorrowBar } from "@/features/borrow/components/BorrowBar";
import {
  addToBorrowSlip,
  getTotalPrice,
  getTotalQuantity,
} from "@/features/borrow/utils/borrow";
import type { BorrowItem,Purpose } from "@/types/borrow";
import type { Equipment } from "@/types/equipment";
import { normalizeText } from "@/utils/normalizeText";
import { CatalogCard } from "./components/CatalogCard";
import { CatalogBanner } from "./components/CatalogBanner";
import { useCatalog } from "./hooks/useCatalog";

export function CatalogScreen() {
  const { equipments, isLoading, error, retry } = useCatalog();
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [items, setItems] = useState<BorrowItem[]>([]);
  const [purpose, setPurpose] = useState<Purpose>("course");
  const [days, setDays] = useState(1);


  function handleAdd(equipment: Equipment) {
    // Functional update: luôn tính từ giỏ hàng mới nhất
    setItems((current) => addToBorrowSlip(current, equipment));
  }

  const visibleEquipments = useMemo(() => {
    const key = normalizeText(keyword);
    return equipments.filter((equipment) => {
      const matchCategory = category === "all" || equipment.category === category;
      const matchKeyword = normalizeText(equipment.name).includes(key);
      return matchCategory && matchKeyword;
    });
  }, [equipments, keyword, category]);
 
  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text>Đang tải danh sách thiết bị...</Text>
      </View>
    );
  }
 
  if (error !== null) {
    return (
      <View style={styles.center}>
        <EmptyState title="Không tải được thực đơn" message={error} />
        <AppButton title="Thử lại" onPress={retry} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <FlatList
        data={visibleEquipments}
        keyExtractor={(equipment) => equipment.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <CatalogCard
              equipment={item}
              onAdd={handleAdd}
            />
          </View>
        )}
        numColumns={2}
        columnWrapperStyle={styles.row}
        ListHeaderComponent={
          <View style={styles.header}>
            <CatalogBanner title="Mượn gì hôm nay?" subtitle="Tối đa 4 thiết bị mỗi phiếu" />
            <SearchBar value={keyword} onChangeText={setKeyword} />
            <ChipGroup
              options={CATEGORIES}
              selected={category}
              onSelect={setCategory}
            />
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            title="Không tìm thấy món"
            message="Thử từ khóa khác hoặc chọn nhóm Tất cả."
          />
        }
        keyboardShouldPersistTaps="handled"

        contentContainerStyle={styles.list}
      />
      <BorrowBar
        quantity={getTotalQuantity(items)}
        totalPrice={getTotalPrice(items, purpose, days)}
        onPress={() => console.log("Phiếu mượn:", items)}
      />
    </View>
  );
}
 
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
    center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: theme.spacing.md,
    backgroundColor: theme.colors.background,
  },
  header: { gap: theme.spacing.md },
  list: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    paddingBottom: 120,
  },
    row: {
    gap: theme.spacing.md,
  },
  item: {
    flex: 1,
  },
});
