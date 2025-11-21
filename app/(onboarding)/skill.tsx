// app/(onboarding)/skill.tsx
// -----------------------------------------------------
// Step 6: Cooking skill level.
// Last onboarding screen before finalizing user profile.
// -----------------------------------------------------

import { router } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import OnboardingProgress from "../../components/OnboardingProgress";
import { supabase } from "../../lib/supabase";

const SKILLS = [
  "Beginner",
  "Intermediate",
  "Advanced",
  "Chef Mode"
];

export default function Skill() {
  const [selected, setSelected] = useState("");

  async function saveSkill() {
    await supabase.auth.updateUser({
      data: {
        skill_level: selected,
        onboarding_complete: true,
      },
    });

    router.replace("/(main)/home");
  }

  return (
    <View style={styles.container}>
      <OnboardingProgress step={6} />

      <Text style={styles.title}>Your cooking skill</Text>

      <View style={styles.options}>
        {SKILLS.map((level) => (
          <TouchableOpacity
            key={level}
            style={[
              styles.option,
              selected === level && styles.optionActive,
            ]}
            onPress={() => setSelected(level)}
          >
            <Text
              style={[
                styles.optionText,
                selected === level && styles.optionTextActive,
              ]}
            >
              {level}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.button, !selected && { opacity: 0.5 }]}
        onPress={saveSkill}
        disabled={!selected}
      >
        <Text style={styles.buttonText}>Finish</Text>
      </TouchableOpacity>
    </View>
  );
}

const PEACH = "#F3A683";

const styles = StyleSheet.create({
  container: { flex: 1, padding: 26, justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 26 },
  options: {
    flexDirection: "column",
    gap: 16,
    marginBottom: 40,
  },
  option: {
    backgroundColor: "#F1F1F1",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 16,
  },
  optionActive: { backgroundColor: PEACH },
  optionText: { fontSize: 16, color: "#444" },
  optionTextActive: { color: "#fff", fontWeight: "700" },
  button: {
    backgroundColor: PEACH,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
