import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { FavoritesProvider } from "@/context/FavoritesContext";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { View } from "react-native";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <FavoritesProvider>
        <View style={{ flex: 1}}>
          <Stack>
            <Stack.Screen name="(tabs)" options={{title: "Product Store" }} />
            <Stack.Screen
              name="details"
              options={{ presentation: "modal", title: "Product Details" }}
            />
          </Stack>
          <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
        </View>
      </FavoritesProvider>
    </ThemeProvider>
  );
}
