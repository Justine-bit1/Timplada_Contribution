import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import "./globals.css";

export default function RootLayout() {
  return (
    <SafeAreaView className="flex-1 bg-[#F2F2F2]">
      <Stack>
        <Stack.Screen name="Screens" options={{ headerShown: false }} />
        <Stack.Screen name="utility" options={{ headerShown: false }} />
      </Stack>
    </SafeAreaView>
  );
}
