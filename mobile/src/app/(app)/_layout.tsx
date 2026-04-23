import { Stack } from "expo-router";
import { theme } from "@/lib/theme";

export default function AppLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.colors.bg } }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="strain/[id]" />
      <Stack.Screen name="user/[id]" />
      <Stack.Screen
        name="log"
        options={{
          presentation: "formSheet",
          sheetAllowedDetents: [0.75, 1.0],
          sheetGrabberVisible: true,
          headerTransparent: true,
          contentStyle: { backgroundColor: "transparent" },
        }}
      />
    </Stack>
  );
}
