import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "@/lib/useColorScheme";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { useFonts } from "expo-font";
import { useSession } from "@/lib/auth/use-session";
import { useGuestStore } from "@/lib/state/guest-store";
import { View } from "react-native";
import { theme } from "@/lib/theme";

SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  initialRouteName: "(app)",
};

const queryClient = new QueryClient();

function RootLayoutNav({ colorScheme }: { colorScheme: "light" | "dark" | null | undefined }) {
  const { data: session, isLoading } = useSession();
  const isGuest = useGuestStore((s) => s.isGuest);

  if (isLoading) return null;

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.colors.bg } }}>
        <Stack.Protected guard={!!session?.user || isGuest}>
          <Stack.Screen name="(app)" />
          <Stack.Screen name="strain-filter" />
          <Stack.Screen name="strain-recommend" options={{ presentation: "formSheet", sheetAllowedDetents: [0.75, 1.0], sheetGrabberVisible: true, headerShown: false }} />
          <Stack.Screen name="news-article" />
          <Stack.Screen name="profile/edit" options={{ presentation: "formSheet", sheetAllowedDetents: [0.75, 1.0], sheetGrabberVisible: true, headerShown: false }} />
        </Stack.Protected>

        <Stack.Protected guard={!session?.user && !isGuest}>
          <Stack.Screen name="sign-in" />
          <Stack.Screen name="verify-otp" />
        </Stack.Protected>
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [fontsLoaded] = useFonts({
    Fraunces_400Regular: require("../../assets/fonts/Fraunces_400Regular.ttf"),
    Fraunces_500Medium_Italic: require("../../assets/fonts/Fraunces_500Medium_Italic.ttf"),
    Fraunces_600SemiBold: require("../../assets/fonts/Fraunces_600SemiBold.ttf"),
    Fraunces_700Bold: require("../../assets/fonts/Fraunces_700Bold.ttf"),
    DMSans_400Regular: require("../../assets/fonts/DMSans_400Regular.ttf"),
    DMSans_500Medium: require("../../assets/fonts/DMSans_500Medium.ttf"),
    DMSans_700Bold: require("../../assets/fonts/DMSans_700Bold.ttf"),
  });

  if (!fontsLoaded) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <KeyboardProvider>
          <StatusBar style="light" />
          <View
            style={{ flex: 1, backgroundColor: theme.colors.bg }}
            onLayout={() => SplashScreen.hideAsync()}>
            <RootLayoutNav colorScheme={colorScheme} />
          </View>
        </KeyboardProvider>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}
