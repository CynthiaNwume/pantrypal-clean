// app/(onboarding)/cuisine.tsx
// -----------------------------------------------------
// Step 5: Cuisine likes/dislikes.
// This helps the AI recommend recipes the user will enjoy.
// -----------------------------------------------------

import { router } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import OnboardingProgress from "../../components/OnboardingProgress";
import { supabase } from "../../lib/supabase";

const CUISINES = [
  "Nigerian", "Caribbean", "Italian", "Mexican",
  "Chinese", "Korean", "Japanese", "Thai",
  "Mediterranean", "Indian", "American"
];

export default function Cuisine() {
  const [selected, setSelected] = useState<string[]>([]);

  function toggle(item: string) {
    setSelected((prev) =>
      prev.includes(item)
        ? prev.filter((i) => i !== item)
        : [...prev, item]
    );
  }

  async function saveCuisine() {
    await supabase.auth.updateUser({
      data: {
        cuisines: selected,
      },
    });

    router.push("/(onboarding)/skill");
  }

  return (
    <ScrollView style={styles.container}>
      <OnboardingProgress step={5} />

      <Text style={styles.title}>Your favorite cuisines</Text>

      <View style={styles.chipContainer}>
        {CUISINES.map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => toggle(item)}
            style={[
              styles.chip,
              selected.includes(item) && styles.chipActive,
            ]}
          >
            <Text
              style={[
                styles.chipText,
                selected.includes(item) && styles.chipTextActive,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={saveCuisine}>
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
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
