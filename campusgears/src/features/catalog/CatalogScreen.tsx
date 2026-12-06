import { useMemo, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { EmptyState } from "@/components/EmptyState";
import { ChipGroup } from "@/components/ChipGroup";
import { SearchBar } from "@/components/SearchBar";
import { CATEGORIES, type CategoryFilter } from "@/constants/categories";
import { theme } from "@/constants/theme";
import { normalizeText } from "@/utils/normalizeText";
import { CatalogCard } from "./components/CatalogCard";
import { CatalogBanner } from "./components/CatalogBanner";
import { EQUIPMENTS } from "./data/sample";

export function CatalogScreen() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
 
  const visibleEquipments = useMemo(() => {
    const key = normalizeText(keyword);
    return EQUIPMENTS.filter((equipment) => {
      const matchCategory = category === "all" || equipment.category === category;
      const matchKeyword = normalizeText(equipment.name).includes(key);
      return matchCategory && matchKeyword;
    });
  }, [keyword, category]);


  return (
    <View style={styles.screen}>
      <FlatList
        data={visibleEquipments}
        keyExtractor={(equipment) => equipment.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <CatalogCard equipment={item} />
          </View>
        )}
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
    </View>
  );
}
 
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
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
