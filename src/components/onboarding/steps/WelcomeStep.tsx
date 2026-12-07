import { Check } from "lucide-react-native";
import { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";

import { LegalDocumentModal } from "@/components/legal/LegalDocumentModal";
import { Button } from "@/components/ui/Button";
import { legalPages, type LegalPage } from "@/data/legal.data";
import { useTheme } from "@/theme/ThemeProvider";

import { mascotImage } from "../onboarding.data";
import { useOnboardingStyles } from "../onboarding.styles";
import type { OnboardingStepProps } from "./types";

type WelcomeStepProps = Pick<OnboardingStepProps, "ownerName" | "onAdvance">;

export default function WelcomeStep({ ownerName, onAdvance }: WelcomeStepProps) {
  const { colors } = useTheme();
  const styles = useOnboardingStyles();
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [openLegalPage, setOpenLegalPage] = useState<LegalPage | null>(null);
  const toggleTerms = () => setAcceptedTerms((current) => !current);

  return (
    <>
      <View style={styles.hero}>
        <Image
          source={mascotImage}
          style={styles.mascot}
          resizeMode="contain"
          accessibilityLabel="StockPilot mascot"
        />
        <Text style={styles.heading}>Hi, {ownerName}!</Text>
        <Text style={styles.title}>Welcome to StockPilot</Text>
        <Text style={styles.subtitle}>Let's set up your store so you can start managing your inventory.</Text>
      </View>

      <View style={styles.actions}>
        <View style={styles.legalConsent}>
          <Pressable
            accessibilityRole="checkbox"
            accessibilityLabel="Agree to the Terms and Conditions and Privacy Policy"
            accessibilityState={{ checked: acceptedTerms }}
            hitSlop={12}
            onPress={toggleTerms}
            style={[styles.checkbox, acceptedTerms && styles.checkboxSelected]}
          >
            {acceptedTerms ? <Check color={colors.text.onPrimary} size={15} strokeWidth={3} /> : null}
          </Pressable>
          <Text style={styles.legalText} onPress={toggleTerms}>
            I have read and agree to the{" "}
            <Text
              accessibilityRole="link"
              onPress={() => setOpenLegalPage("terms")}
              style={styles.legalLink}
            >
              {legalPages.terms.title}
            </Text>
            {" "}and{" "}
            <Text
              accessibilityRole="link"
              onPress={() => setOpenLegalPage("privacy")}
              style={styles.legalLink}
            >
              {legalPages.privacy.title}
            </Text>
            .
          </Text>
        </View>
        <Button
          title="Get Started"
          size="lg"
          disabled={!acceptedTerms}
          onPress={onAdvance}
          style={styles.action}
        />
      </View>

      <LegalDocumentModal page={openLegalPage} onClose={() => setOpenLegalPage(null)} />
    </>
  );
}
