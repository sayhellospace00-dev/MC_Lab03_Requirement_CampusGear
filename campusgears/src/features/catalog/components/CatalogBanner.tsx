import { ImageBackground, StyleSheet, Text, View } from "react-native";
import { theme } from "@/constants/theme";
 
type CatalogBannerProps = {
  title: string;
  subtitle?: string;
};
 
export function CatalogBanner({ title, subtitle = "" }: CatalogBannerProps) {
  return (
    <ImageBackground
      source={require("@/assets/images/banner.png")}
      style={styles.banner}
      imageStyle={styles.image}
    >
      <View style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        {subtitle !== "" && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
    </ImageBackground>
  );
}
 
const styles = StyleSheet.create({
  banner: { height: 150, justifyContent: "center" },
  image: { borderRadius: theme.radius.md },
  texts: { width: "48%", paddingLeft: theme.spacing.lg, gap: theme.spacing.xs },
  title: { fontSize: 22, fontWeight: "800", color: "#FFFFFF" },
  subtitle: { fontSize: 13, color: "#FFFFFF" },
});
