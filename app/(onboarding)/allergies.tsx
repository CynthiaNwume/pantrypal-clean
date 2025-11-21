// app/(onboarding)/allergies.tsx
// -----------------------------------------------------
// Step 3 of onboarding: Allergies
// Includes a search field and selectable chip list.
// User can pick multiple allergies, stored as an array.
// -----------------------------------------------------

import { router } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import OnboardingProgress from "../../components/OnboardingProgress";
import { supabase } from "../../lib/supabase";

const ALLERGY_LIST = [
  "Gluten",
  "Dairy",
  "Eggs",
  "Peanuts",
  "Tree Nuts",
  "Soy",
  "Wheat",
  "Shellfish",
  "Fish",
  "Sesame",
  "Mustard",
  "Corn",
  "Coconut",
];

export default function Allergies() {
  const [selected, setSelected] = useState<string[]>([]);
  const [search, setSearch] = useState("");

  const filtered = ALLERGY_LIST.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  function toggle(item: string) {
    setSelected((prev) =>
      prev.includes(item)
        ? prev.filter((i) => i !== item)
        : [...prev, item]
    );
  }

  async function saveAllergies() {
    const { data: userData } = await supabase.auth.getUser();
    await supabase.auth.updateUser({
      data: {
        allergies: selected,
      },
    });

    router.push("/(onboarding)/goals");
  }

  return (
    <View style={styles.container}>
      <OnboardingProgress step={3} />
      <Text style={styles.title}>Any allergies?</Text>

      <TextInput
        placeholder="Search allergies..."
        style={styles.search}
        value={search}
        onChangeText={setSearch}
      />

      <ScrollView style={{ marginTop: 10 }}>
        <View style={styles.chipContainer}>
          {filtered.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.chip,
                selected.includes(item) && styles.chipActive,
              ]}
              onPress={() => toggle(item)}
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
      </ScrollView>

      <TouchableOpacity style={styles.button} onPress={saveAllergies}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const PEACH = "#F3A683";

const styles = StyleSheet.create({
  container: { flex: 1, padding: 26 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 16 },
  search: {
    backgroundColor: "#F8F8F8",
    height: 50,
    borderRadius: 16,
    paddingHorizontal: 16,
  },
  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    paddingBottom: 60,
  },
  chip: {
    backgroundColor: "#F1F1F1",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  chipActive: {
    backgroundColor: PEACH,
  },
  chipText: {
    color: "#444",
  },
  chipTextActive: {
    color: "#fff",
    fontWeight: "600",
  },
  button: {
    backgroundColor: PEACH,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
