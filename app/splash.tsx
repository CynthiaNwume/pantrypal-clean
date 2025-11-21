// app/splash.tsx
// -----------------------------------------------------
// Splash screen displayed on app startup.
// Shows "PantryPal" with a peach underline and then
// transitions to the Welcome screen after 1.5 seconds.
// -----------------------------------------------------

// app/splash.tsx
import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";

export default function SplashScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    const timeout = setTimeout(() => {
      router.replace("/welcome"); // ⭐ Correct path
    }, 1500);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Text style={[styles.logo, { opacity: fadeAnim }]}>
        Pantry Pal
      </Animated.Text>
      <View style={styles.underline} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    color: "#fff",
    fontSize: 42,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  underline: {
    marginTop: 6,
    width: 120,
    height: 4,
    backgroundColor: "#F3A683",
    borderRadius: 10,
  },
});
