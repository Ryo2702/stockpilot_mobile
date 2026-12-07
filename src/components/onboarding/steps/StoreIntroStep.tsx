import { CircleCheck } from "lucide-react-native";
import { useSQLiteContext } from "expo-sqlite";
import { Platform, Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { APP_EVENT_KEYS, trackAppEvent } from "@/services/event-tracking.service";
import { useTheme } from "@/theme/ThemeProvider";

import { nextSteps } from "../onboarding.data";
import { useOnboardingStyles } from "../onboarding.styles";
import type { OnboardingStepProps } from "./types";

type StoreIntroStepProps = Pick<OnboardingStepProps, "onAdvance">;

export default function StoreIntroStep({ onAdvance }: StoreIntroStepProps) {
  const { colors } = useTheme();
  const styles = useOnboardingStyles();
  const db = useSQLiteContext();

  // Closing the app is only possible on Android; elsewhere just move on.
  const maybeLater = () => {
    if (Platform.OS !== "android") {
      onAdvance();
      return;
    }
    void trackAppEvent(db, APP_EVENT_KEYS.exitRequested, { source: "onboarding_maybe_later" });
  };

  return (
    <>
      <View style={styles.hero}>
        <CircleCheck color={colors.primary[600]} size={56} strokeWidth={1.8} />
        <Text style={styles.heading}>You're all set!</Text>
        <Text style={styles.subtitle}>Now let's create your first store to get started.</Text>
      </View>

      <View style={styles.actions}>
        <View style={styles.nextSteps}>
          <Text style={styles.nextTitle}>What's next?</Text>
          {nextSteps.map((label, index) => (
            <View key={label} style={styles.nextRow}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.nextLabel}>{label}</Text>
            </View>
          ))}
        </View>
        <Button title="Create Your First Store" size="lg" onPress={onAdvance} style={styles.action} />
        <Button title="Maybe Later" size="lg" variant="secondary" onPress={maybeLater} style={styles.action} />
      </View>
    </>
  );
}
