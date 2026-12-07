import { Alert, BackHandler, Platform } from "react-native";

let confirming = false;

/** Ask before closing the app. Android only: iOS and web do not let apps close themselves. */
export function confirmExitApp() {
  if (Platform.OS !== "android" || confirming) return;
  confirming = true;
  const done = () => {
    confirming = false;
  };

  Alert.alert(
    "Exit StockPilot?",
    "Are you sure you want to close the app?",
    [
      { text: "Cancel", style: "cancel", onPress: done },
      {
        text: "Exit",
        style: "destructive",
        onPress: () => {
          done();
          BackHandler.exitApp();
        },
      },
    ],
    { cancelable: true, onDismiss: done },
  );
}
