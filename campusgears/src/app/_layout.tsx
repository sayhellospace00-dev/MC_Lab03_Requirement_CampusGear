import { Stack } from "expo-router";
import { theme } from "@/constants/theme";
import { BorrowProvider } from "@/features/borrow/BorrowContext";

export default function RootLayout() {
  return (
    <BorrowProvider>
      <Stack
        screenOptions={{
          headerTransparent: false,
          headerStyle: { backgroundColor: theme.colors.background },
          headerTintColor: theme.colors.primary,
          headerShadowVisible: false,
          headerBackTitle: "Menu",
        }}
      >
        <Stack.Screen name="index" options={{ title: "CampusGear" }} />
        <Stack.Screen name="equipment" options={{ title: "Chi tiết" }} />
        <Stack.Screen name="slip" options={{ title: "Phiếu mượn" }}/>
        <Stack.Screen name="result" options={{ title: "Kết quả" }}/>
      </Stack>
    </BorrowProvider>
  );
}