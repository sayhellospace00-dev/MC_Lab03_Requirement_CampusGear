import { Stack } from "expo-router";
import { Text } from "react-native"; 

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerTitle: () => (
          <Text
            style={{
              color: "#48847D",
              fontSize: 20,
              fontWeight: "bold",
            }}
          >
            CampusGear
          </Text>
        ),
        headerTitleAlign: "center",
        headerTransparent: false, // header đục, không đè lên nội dung
        headerStyle: { backgroundColor: "#F0FDFA" },
      }}
    />
  );
}
