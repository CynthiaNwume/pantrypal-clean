// app/(onboarding)/basic.tsx
// -----------------------------------------------------
// Collects: first name, last name, nickname, date of birth, gender
// Saves partial metadata and moves to next step.
// -----------------------------------------------------

import { router } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import OnboardingProgress from "../../components/OnboardingProgress";
import { supabase } from "../../lib/supabase";

export default function BasicInfo() {
  const [firstName, setFirst] = useState("");
  const [lastName, setLast] = useState("");
  const [nickname, setNick] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");

  async function saveBasic() {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) return;

    await supabase.auth.updateUser({
      data: {
        first_name: firstName,
        last_name: lastName,
        nickname,
        dob,
        gender,
      }
    });

    router.push("/(onboarding)/dietary");
  }

  return (
    <View style={styles.container}>
      <OnboardingProgress step={1} />

      <Text style={styles.title}>Tell us about you</Text>

      <TextInput
        placeholder="First name"
        style={styles.input}
        value={firstName}
        onChangeText={setFirst}
      />

      <TextInput
        placeholder="Last name"
        style={styles.input}
        value={lastName}
        onChangeText={setLast}
      />

      <TextInput
        placeholder="Nickname (optional)"
        style={styles.input}
        value={nickname}
        onChangeText={setNick}
      />

      <TextInput
        placeholder="Date of Birth (YYYY-MM-DD)"
        style={styles.input}
        value={dob}
        onChangeText={setDob}
      />

      <TextInput
        placeholder="Gender (type or identify freely)"
        style={styles.input}
        value={gender}
        onChangeText={setGender}
      />

      <TouchableOpacity style={styles.button} onPress={saveBasic}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const PEACH = "#F3A683";

const styles = StyleSheet.create({
  container: { flex: 1, padding: 26 },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 30,
    color: "#1A1A1A",
  },
  input: {
    width: "100%",
    height: 55,
    backgroundColor: "#F8F8F8",
    paddingHorizontal: 16,
    borderRadius: 16,
    marginBottom: 14,
  },
  button: {
    backgroundColor: PEACH,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
