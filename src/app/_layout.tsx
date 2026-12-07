import { Suspense, useEffect, useState } from "react";
import { useFonts } from "expo-font";
import { router, Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { BackHandler, Platform, Text, View } from "react-native";

import { migrate } from "@/database/migrate";
import { addAppEventListener, APP_EVENT_KEYS } from "@/services/event-tracking.service";
import { confirmExitApp } from "@/utils/confirmExitApp";
import { colors as defaultColors, ThemeProvider, typography } from "@/theme";
import { appFonts } from "@/theme/fonts";
import { useTheme } from "@/theme/ThemeProvider";

type DatabaseTab = "checking" | "ready" | "busy";

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(appFonts);
  // ponytail: Web SQLite is single-tab until Expo supports shared OPFS handles.
  const [databaseTab, setDatabaseTab] = useState<DatabaseTab>(
    Platform.OS === "web" ? "checking" : "ready",
  );

  useEffect(() => {
    if (Platform.OS !== "web" || !navigator.locks) {
      setDatabaseTab("ready");
      return;
    }

    let active = true;
    let release!: () => void;
    const released = new Promise<void>((resolve) => {
      release = resolve;
    });

    void navigator.locks
      .request("stockpilot.sqlite", { ifAvailable: true }, async (lock) => {
        if (!active) return;
        if (!lock) {
          setDatabaseTab("busy");
          return;
        }
        setDatabaseTab("ready");
        await released;
      })
      .catch(() => {
        if (active) setDatabaseTab("busy");
      });

    return () => {
      active = false;
      release();
    };
  }, []);

  if (databaseTab === "checking" || (!fontsLoaded && !fontError)) return null;
  if (databaseTab === "busy") {
    return (
      <View style={{ flex: 1, justifyContent: "center", padding: 24, backgroundColor: defaultColors.background.app }}>
        <Text accessibilityRole="alert" style={[typography.body, { color: defaultColors.text.primary }]}>
          StockPilot’s web database is already open in another tab. Close that tab and reload this page.
        </Text>
      </View>
    );
  }

  return (
    <Suspense fallback={null}>
      <SQLiteProvider databaseName="stockpilot.db" onInit={migrate} useSuspense>
        <ThemeProvider>
          <RootContent />
        </ThemeProvider>
      </SQLiteProvider>
    </Suspense>
  );
}

function RootContent() {
  const { colors } = useTheme();

  // Android only: iOS does not allow apps to close themselves.
  useEffect(() => {
    const removeExitListener = addAppEventListener(APP_EVENT_KEYS.exitRequested, confirmExitApp);
    // Screens that handle back themselves register later and run first.
    const backPress = BackHandler.addEventListener("hardwareBackPress", () => {
      if (router.canGoBack()) return false;
      confirmExitApp();
      return true;
    });

    return () => {
      removeExitListener();
      backPress.remove();
    };
  }, []);

  return (
    <Stack screenOptions={{
      headerShown: false,
      contentStyle: { backgroundColor: colors.background.app },
    }} />
  );
}
