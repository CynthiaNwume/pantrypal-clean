// app/(onboarding)/dietary.tsx
// -----------------------------------------------------
// User dietary patterns (vegan, vegetarian, halal, etc.)
// Uses pill buttons (rounded chips) to select multiples.
// -----------------------------------------------------

import { router } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import OnboardingProgress from "../../components/OnboardingProgress";
import { supabase } from "../../lib/supabase";

const OPTIONS = [
  "Vegan", "Vegetarian", "Pescatarian", "Halal", "Kosher",
  "Keto", "Paleo", "No restrictions"
];

export default function Dietary() {
  const [selected, setSelected] = useState<string[]>([]);

  function toggle(option: string) {
    setSelected(prev =>
      prev.includes(option) ? prev.filter(o => o !== option) : [...prev, option]
    );
  }

  async function saveDietary() {
    const { data: userData } = await supabase.auth.getUser();
    await supabase.auth.updateUser({
      data: {
        dietary_preferences: selected,
      }
    });

    router.push("/(onboarding)/allergies");
  }

  return (
    <ScrollView style={styles.container}>
      <OnboardingProgress step={2} />

      <Text style={styles.title}>Your dietary preferences</Text>

      <View style={styles.chipContainer}>
        {OPTIONS.map(opt => (
          <TouchableOpacity
            key={opt}
            onPress={() => toggle(opt)}
            style={[
              styles.chip,
              selected.includes(opt) && styles.chipSelected
            ]}
          >
            <Text
              style={[
                styles.chipText,
                selected.includes(opt) && styles.chipTextSelected
              ]}
            >
              {opt}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={saveDietary}>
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
    marginBottom: 30,
  },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: "#F1F1F1",
    borderRadius: 20,
  },
  chipSelected: {
    backgroundColor: PEACH,
  },
  chipText: { color: "#444" },
  chipTextSelected: { color: "#fff", fontWeight: "600" },

  button: {
    backgroundColor: PEACH,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 40,
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
