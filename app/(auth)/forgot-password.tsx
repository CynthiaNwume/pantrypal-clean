// app/(auth)/forgot-password.tsx
// -----------------------------------------------------
// Users enter email to receive a password reset link.
// -----------------------------------------------------

import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
import { resetPasswordEmail } from "../../lib/auth";
import React from "react";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");

  async function handleReset() {
    const { error } = await resetPasswordEmail(email);
    if (error) alert(error.message);
    else alert("Password reset email sent.");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reset Password</Text>

      <TextInput
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TouchableOpacity style={styles.button} onPress={handleReset}>
        <Text style={styles.buttonText}>Send reset link</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.linkText}>Back to login</Text>
      </TouchableOpacity>
    </View>
  );
}

const PEACH = "#F3A683";

const styles = StyleSheet.create({
  container: { flex: 1, padding: 28, justifyContent: "center" },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 40 },
  input: {
    width: "100%",
    height: 55,
    backgroundColor: "#F8F8F8",
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  button: {
    backgroundColor: PEACH,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  linkText: { color: "#888", marginTop: 20, textAlign: "center" },
});
