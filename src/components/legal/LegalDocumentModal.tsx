import { X } from "lucide-react-native";
import { Modal, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { legalPages, type LegalPage } from "@/data/legal.data";
import { radii, spacing, typography, useThemeStyles } from "@/theme";
import type { ThemeColors } from "@/theme/tokens";

type LegalDocumentModalProps = {
  /** The document to show, or null when closed. */
  page: LegalPage | null;
  onClose: () => void;
};

/** Full-screen reader for the Terms & Conditions, Privacy Policy and other legal pages. */
export function LegalDocumentModal({ page, onClose }: LegalDocumentModalProps) {
  const styles = useThemeStyles(createStyles);
  const content = page ? legalPages[page] : null;

  return (
    <Modal
      visible={content !== null}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onClose}
    >
      <SafeAreaProvider>
        <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
          {content ? (
            <>
              <View style={styles.header}>
                <Text accessibilityRole="header" style={styles.title}>{content.title}</Text>
                <IconButton icon={X} label={`Close ${content.title}`} onPress={onClose} />
              </View>
              <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.intro}>{content.intro}</Text>
                {content.sections.map((section, index) => (
                  <View key={section.heading} style={styles.section}>
                    <Text accessibilityRole="header" style={styles.heading}>
                      {index + 1}. {section.heading}
                    </Text>
                    <Text style={styles.body}>{section.body}</Text>
                  </View>
                ))}
              </ScrollView>
              <View style={styles.footer}>
                <Button title="Close" size="lg" onPress={onClose} />
              </View>
            </>
          ) : null}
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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing[3],
    paddingHorizontal: spacing[5],
    paddingVertical: spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: colors.border.default,
  },
  title: {
    ...typography.title,
    flex: 1,
    color: colors.text.primary,
  },
  content: {
    gap: spacing[4],
    padding: spacing[5],
  },
  intro: {
    ...typography.body,
    color: colors.text.secondary,
  },
  section: {
    gap: spacing[1],
    padding: spacing[4],
    borderRadius: radii.lg,
    backgroundColor: colors.background.app,
  },
  heading: {
    ...typography.bodyMedium,
    color: colors.text.primary,
  },
  body: {
    ...typography.body,
    color: colors.text.secondary,
  },
  footer: {
    paddingHorizontal: spacing[5],
    paddingVertical: spacing[3],
    borderTopWidth: 1,
    borderTopColor: colors.border.default,
  },
});
