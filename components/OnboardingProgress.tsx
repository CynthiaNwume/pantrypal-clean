// components/OnboardingProgress.tsx
// -----------------------------------------------------
// Small progress indicator shown at the top of each step.
// The active step is peach, inactive ones are light gray.
// -----------------------------------------------------

import { View, StyleSheet } from "react-native";

export default function OnboardingProgress({ step }: { step: number }) {
  return (
    <View style={styles.container}>
      {[1,2,3,4,5,6].map(i => (
        <View
          key={i}
          style={[
            styles.dot,
            { backgroundColor: i === step ? "#F3A683" : "#EAEAEA" }
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginBottom: 30,
    marginTop: 50,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 20,
  },
});
