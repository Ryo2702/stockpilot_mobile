import { Lightbulb, MapPin } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import { Modal, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { tutorialSteps } from "@/data/tutorial.data";
import { radii, spacing, typography, useTheme, useThemeStyles } from "@/theme";
import type { ThemeColors } from "@/theme/tokens";

type TutorialModalProps = {
  visible: boolean;
  /** Called when the tutorial is finished or skipped. */
  onClose: (reason: "finished" | "skipped") => void;
};

/** Step-by-step guide to every part of StockPilot. Users can skip it at any time. */
export function TutorialModal({ visible, onClose }: TutorialModalProps) {
  const { colors } = useTheme();
  const styles = useThemeStyles(createStyles);
  const [index, setIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const step = tutorialSteps[index];
  const isFirst = index === 0;
  const isLast = index === tutorialSteps.length - 1;
  const StepIcon = step.icon;

  useEffect(() => {
    if (visible) setIndex(0);
  }, [visible]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [index]);

  const next = () => (isLast ? onClose("finished") : setIndex(index + 1));
  const back = () => (isFirst ? onClose("skipped") : setIndex(index - 1));

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="fullScreen" onRequestClose={back}>
      <SafeAreaProvider>
        <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
          <View style={styles.header}>
            <Text style={styles.counter}>
              Step {index + 1} of {tutorialSteps.length}
            </Text>
            {!isLast ? (
              <Button title="Skip" variant="ghost" size="sm" onPress={() => onClose("skipped")} />
            ) : null}
          </View>
          <View
            accessibilityRole="progressbar"
            accessibilityValue={{ min: 1, max: tutorialSteps.length, now: index + 1 }}
            style={styles.progressTrack}
          >
            <View style={[styles.progressFill, { width: `${((index + 1) / tutorialSteps.length) * 100}%` }]} />
          </View>

          <ScrollView ref={scrollRef} contentContainerStyle={styles.content}>
            <View style={styles.iconCircle}>
              <StepIcon color={colors.primary[700]} size={32} strokeWidth={1.8} />
            </View>
            <View style={styles.location}>
              <MapPin color={colors.text.muted} size={14} />
              <Text style={styles.locationText}>{step.location}</Text>
            </View>
            <Text accessibilityRole="header" style={styles.title}>{step.title}</Text>
            <Text style={styles.summary}>{step.summary}</Text>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>How it works</Text>
              {step.howItWorks.map((line, lineIndex) => (
                <View key={line} style={styles.stepRow}>
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>{lineIndex + 1}</Text>
                  </View>
                  <Text style={styles.stepText}>{line}</Text>
                </View>
              ))}
            </View>

            {step.tips?.length ? (
              <View style={styles.tips}>
                <View style={styles.tipsHeader}>
                  <Lightbulb color={colors.primary[700]} size={16} />
                  <Text style={styles.tipsTitle}>Tips</Text>
                </View>
                {step.tips.map((tip) => (
                  <Text key={tip} style={styles.tipText}>• {tip}</Text>
                ))}
              </View>
            ) : null}
          </ScrollView>

          <View style={styles.footer}>
            <Button
              title={isFirst ? "Skip Tutorial" : "Back"}
              variant="secondary"
              size="lg"
              onPress={back}
              style={styles.footerButton}
            />
            <Button
              title={isLast ? "Finish" : "Next"}
              size="lg"
              onPress={next}
              style={styles.footerButton}
            />
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </Modal>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background.surface,
  },
  header: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing[5],
  },
  counter: {
    ...typography.label,
    color: colors.text.secondary,
  },
  progressTrack: {
    height: 4,
    marginHorizontal: spacing[5],
    borderRadius: radii.full,
    backgroundColor: colors.border.default,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: radii.full,
    backgroundColor: colors.primary[600],
  },
  content: {
    gap: spacing[3],
    padding: spacing[5],
  },
  iconCircle: {
    width: 64,
    height: 64,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.full,
    backgroundColor: colors.primary[50],
  },
  location: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1],
  },
  locationText: {
    ...typography.caption,
    flex: 1,
    color: colors.text.muted,
  },
  title: {
    ...typography.title,
    color: colors.text.primary,
  },
  summary: {
    ...typography.body,
    color: colors.text.secondary,
  },
  card: {
    gap: spacing[3],
    padding: spacing[4],
    borderRadius: radii.lg,
    backgroundColor: colors.background.app,
  },
  cardTitle: {
    ...typography.bodyMedium,
    color: colors.text.primary,
  },
  stepRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing[3],
  },
  stepNumber: {
    width: 22,
    height: 22,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.full,
    backgroundColor: colors.primary[600],
  },
  stepNumberText: {
    ...typography.caption,
    color: colors.text.onPrimary,
    fontWeight: "700",
  },
  stepText: {
    ...typography.body,
    flex: 1,
    color: colors.text.primary,
  },
  tips: {
    gap: spacing[2],
    padding: spacing[4],
    borderWidth: 1,
    borderColor: colors.primary[600],
    borderRadius: radii.lg,
    backgroundColor: colors.primary[50],
  },
  tipsHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
  },
  tipsTitle: {
    ...typography.label,
    color: colors.primary[700],
  },
  tipText: {
    ...typography.body,
    color: colors.text.primary,
  },
  footer: {
    flexDirection: "row",
    gap: spacing[3],
    paddingHorizontal: spacing[5],
    paddingVertical: spacing[3],
    borderTopWidth: 1,
    borderTopColor: colors.border.default,
  },
  footerButton: {
    flex: 1,
  },
});
