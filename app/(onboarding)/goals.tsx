// app/(onboarding)/goals.tsx
// -----------------------------------------------------
// Step 4: Goals (weight loss, muscle gain, budget meals, etc.)
// Users can select multiple goals.
// -----------------------------------------------------

import { router } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import OnboardingProgress from "../../components/OnboardingProgress";
import { supabase } from "../../lib/supabase";

const GOALS = [
  "Weight Loss",
  "Weight Gain",
  "Muscle Building",
  "Balanced Eating",
  "Budget Cooking",
  "Quick Meals",
  "Gut Health",
  "High Protein",
  "Low Carb",
  "Low Sodium",
  "Sugar Conscious",
];

export default function Goals() {
  const [selected, setSelected] = useState<string[]>([]);

  function toggle(goal: string) {
    setSelected((prev) =>
      prev.includes(goal)
        ? prev.filter((i) => i !== goal)
        : [...prev, goal]
    );
  }

  async function saveGoals() {
    await supabase.auth.updateUser({
      data: {
        goals: selected,
      },
    });

    router.push("/(onboarding)/cuisine");
  }

  return (
    <ScrollView style={styles.container}>
      <OnboardingProgress step={4} />

      <Text style={styles.title}>Your goals</Text>

      <View style={styles.chipContainer}>
        {GOALS.map((goal) => (
          <TouchableOpacity
            key={goal}
            style={[
              styles.chip,
              selected.includes(goal) && styles.chipActive,
            ]}
            onPress={() => toggle(goal)}
          >
            <Text
              style={[
                styles.chipText,
                selected.includes(goal) && styles.chipTextActive,
              ]}
            >
              {goal}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={saveGoals}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const PEACH = "#F3A683";

const styles = StyleSheet.create({
  container: { flex: 1, padding: 26 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 26 },
  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 40,
  },
  chip: {
    backgroundColor: "#F1F1F1",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  chipActive: { backgroundColor: PEACH },
  chipText: { color: "#444" },
  chipTextActive: { color: "#fff", fontWeight: "600" },
  button: {
    backgroundColor: PEACH,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 40,
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
