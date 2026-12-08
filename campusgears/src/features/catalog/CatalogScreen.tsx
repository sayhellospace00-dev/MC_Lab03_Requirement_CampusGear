
import { router } from "expo-router";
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

import type { Equipment } from "@/types/equipment";

import { BorrowBar } from "@/features/borrow/components/BorrowBar";
import { useBorrow } from "@/features/borrow/BorrowContext";

import { normalizeText } from "@/utils/normalizeText";

import { CatalogCard } from "./components/CatalogCard";
import { CatalogBanner } from "./components/CatalogBanner";
import { useCatalog } from "./hooks/useCatalog";

export function CatalogScreen() {
  const { equipments, isLoading, error, retry } = useCatalog();

  const {
    add,
    totalQuantity,
    totalPrice,
  } = useBorrow();

  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");

  function handleAdd(equipment: Equipment) {
    add(equipment);
  }

  const visibleEquipments = useMemo(() => {
    const key = normalizeText(keyword);

    return equipments.filter((equipment) => {
    const matchCategory =
      category === "all" ||
      (category === "available"
        ? equipment.stock > 0
        : equipment.category === category);

    // Lọc theo tên thiết bị
    const matchKeyword =
      normalizeText(equipment.name).includes(key);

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
        <EmptyState
          title="Không tải được danh sách thiết bị"
          message={error}
        />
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
            onDetail={(equipment) =>
            router.push({
            pathname: "/equipment",
            params: { id: equipment.id },
          })
          }
          />
          </View>
        )}
        numColumns={2}
        columnWrapperStyle={styles.row}
        ListHeaderComponent={
          <View style={styles.header}>
            <CatalogBanner
              title="Mượn gì hôm nay?"
              subtitle="Tối đa 4 thiết bị mỗi phiếu"
            />

            <SearchBar
              value={keyword}
              onChangeText={setKeyword}
            />

            <ChipGroup
              options={CATEGORIES}
              selected={category}
              onSelect={setCategory}
            />
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            title="Không tìm thấy thiết bị"
            message="Thử từ khóa khác hoặc chọn nhóm Tất cả."
          />
        }
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
      />

      <BorrowBar
        quantity={totalQuantity}
        totalPrice={totalPrice}
        onPress={() => router.push("/slip")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: theme.spacing.md,
    backgroundColor: theme.colors.background,
  },
  header: {
    gap: theme.spacing.md,
  },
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
