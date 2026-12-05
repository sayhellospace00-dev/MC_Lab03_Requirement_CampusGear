import { FlatList, StyleSheet, View } from "react-native";
import { theme } from "@/constants/theme";
import { CatalogCard } from "./components/CatalogCard";
import { CatalogBanner } from "./components/CatalogBanner";
import { EQUIPMENTS } from "./data/sample";

export function CatalogScreen() {
  return (
    <View style={styles.screen}>
      <FlatList
        data={EQUIPMENTS}
        keyExtractor={(equipment) => equipment.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <CatalogCard equipment={item} />
          </View>
        )}
                ListHeaderComponent={
          <CatalogBanner title="Mượn gì hôm nay?" subtitle="Tối đa 4 thiết bị mỗi phiếu" />
        }
        contentContainerStyle={styles.list}
      />
    </View>
  );
}
 
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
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
