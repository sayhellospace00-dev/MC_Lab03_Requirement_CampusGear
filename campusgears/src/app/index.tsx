import { Text, View } from "react-native";
import { theme } from "@/constants/theme";
import { CatalogueCard } from "@/features/catalog/components/CatalogueCard";
import { EQUIPMENTS } from "@/features/catalog/data/sample";

export default function Index() {
  return (
    <View
      style={{ flex: 1, padding: 16, backgroundColor: theme.colors.background }}
    >
      <CatalogueCard equipment={EQUIPMENTS[0]} />
    </View>
  );
}


