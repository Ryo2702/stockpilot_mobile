import { Check } from "lucide-react-native";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { radii, spacing, typography, useTheme, useThemeStyles } from "@/theme";
import type { ThemeColors } from "@/theme/tokens";
import type { StoreType } from "@/validation/store.validation";

import { storeTypeOptions } from "../store.data";

type StoreTypePicturePickerProps = {
  value?: StoreType;
  onChange: (value: StoreType) => void;
};

/** Lets a custom ("Add your own") store type use any of the store type pictures. */
export function StoreTypePicturePicker({ value, onChange }: StoreTypePicturePickerProps) {
  const { colors } = useTheme();
  const styles = useThemeStyles(createStyles);
  const selectedValue = value ?? "other";

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Store type picture</Text>
      <ScrollView
        horizontal
        accessibilityRole="radiogroup"
        contentContainerStyle={styles.scroller}
        showsHorizontalScrollIndicator={false}
      >
        {storeTypeOptions.map((option) => {
          const selected = option.value === selectedValue;
          const pictureName = option.value === "other" ? "Default" : option.label;
          return (
            <Pressable
              key={option.value}
              accessibilityLabel={`${pictureName} picture`}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              onPress={() => onChange(option.value)}
              style={({ pressed }) => [
                styles.choice,
                selected && styles.choiceSelected,
                pressed && styles.choicePressed,
              ]}
            >
              <Image accessible={false} source={option.image} resizeMode="contain" style={styles.image} />
              {selected ? (
                <View style={styles.check}>
                  <Check color={colors.text.onPrimary} size={10} strokeWidth={3} />
                </View>
              ) : null}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
    gap: spacing[2],
  },
  label: {
    ...typography.label,
    color: colors.text.secondary,
  },
  scroller: {
    gap: spacing[2],
    paddingVertical: spacing[1],
  },
  choice: {
    position: "relative",
    width: 60,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border.default,
    borderRadius: radii.lg,
    backgroundColor: colors.background.surface,
  },
  choiceSelected: {
    borderWidth: 2,
    borderColor: colors.primary[600],
    backgroundColor: colors.primary[50],
  },
  choicePressed: {
    opacity: 0.7,
  },
  image: {
    width: 44,
    height: 44,
  },
  check: {
    position: "absolute",
    top: 2,
    right: 2,
    width: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.full,
    backgroundColor: colors.primary[600],
  },
});
