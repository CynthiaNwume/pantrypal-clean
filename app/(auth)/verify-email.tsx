// app/(auth)/verify-email.tsx
// -----------------------------------------------------
// After signing up, user is redirected here.
// They must verify their email before continuing.
// -----------------------------------------------------

import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function VerifyEmailScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify Your Email</Text>
      <Text style={styles.sub}>
        We sent you a verification link.  
        Please check your inbox to activate your account.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 26 },
  title: { fontSize: 26, fontWeight: "700", marginBottom: 12, textAlign: "center" },
  sub: { textAlign: "center", color: "#555", fontSize: 16 },
});
