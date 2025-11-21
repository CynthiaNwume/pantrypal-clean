import { Ionicons } from "@expo/vector-icons";
import BottomSheet from "@gorhom/bottom-sheet";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AddItemSheet from "../../components/AddItemSheet";
import { supabase } from "../../lib/supabase";

const { width } = Dimensions.get("window");
const PEACH = "#F3A683";
const sheetRef = useRef<BottomSheet>(null);

export default function HomeScreen() {
  const router = useRouter();
  const [nickname, setNickname] = useState("");

  useEffect(() => {
    loadUser();
  }, []);

  async function loadUser() {
    const { data } = await supabase.auth.getUser();
    const meta = data.user?.user_metadata;

    setNickname(meta?.nickname || meta?.first_name || "Friend");
  }

  function greeting() {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  }

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {/* HEADER */}
        <Text style={styles.greeting}>
          {greeting()}, {nickname}
        </Text>
        <Text style={styles.subtitle}>What are we cooking today?</Text>

        {/* MOOD FILTERS */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 18 }}>
          <View style={styles.chipRow}>
            {["Quick", "Comfort", "Healthy", "Budget", "Protein", "Vegan"].map((mood) => (
              <TouchableOpacity key={mood} style={styles.chip}>
                <Text style={styles.chipText}>{mood}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* QUICK ACTIONS */}
        <View style={styles.actionsRow}>
          {[
            { title: "Scan", icon: "scan", nav: "/(main)/scan" },
            { title: "Pantry", icon: "basket", nav: "/(main)/pantry" },
            { title: "Planner", icon: "calendar", nav: "/planner" },
            { title: "Saved", icon: "heart", nav: "/saved" },
          ].map((item) => (
            <TouchableOpacity
              key={item.title}
              style={styles.actionBox}
              onPress={() => router.push(item.nav)}
            >
              <Ionicons name={item.icon as any} size={26} color="#333" />
              <Text style={styles.actionText}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* FEATURED RECIPES (placeholder; real data coming later) */}
        <Text style={styles.sectionTitle}>Featured Recipes</Text>
        <View style={styles.placeholderCard}>
          <Text style={styles.placeholderText}>Recipes will appear here soon.</Text>
        </View>

        {/* PANTRY RECOMMENDATIONS */}
        <Text style={styles.sectionTitle}>Based on your pantry</Text>
        <View style={styles.placeholderCard}>
          <Text style={styles.placeholderText}>Smart suggestions coming soon.</Text>
        </View>
      </ScrollView>

      {/* FLOATING ASSISTANT BUTTON */}
      <TouchableOpacity
        style={styles.aiButton}
        onPress={() => router.push("(main)/assistant")}
      >
        <Ionicons name="chatbubble-ellipses" size={22} color="#fff" />
        <Text style={styles.aiButtonText}>Ask PantryPal</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => sheetRef.current?.expand()}
      >
      <Text style={styles.fabPlus}>+</Text>
      </TouchableOpacity>

      <AddItemSheet ref={sheetRef} />

    </View>
  );
}

const styles = StyleSheet.create({

  fab: {
    position: "absolute",
    bottom: 30,
    right: 25,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: PEACH,
    justifyContent: "center",
    alignItems: "center",
    elevation: 10,
  },
  fabPlus: {
    color: "#fff",
    fontSize: 34,
    marginTop: -2,
  },  

  screen: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 22,
  },

  greeting: {
    fontSize: 30,
    fontWeight: "700",
    marginTop: 50,
    color: "#1A1A1A",
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    marginTop: 4,
  },

  chipRow: { flexDirection: "row", gap: 10 },
  chip: {
    backgroundColor: "#F1F1F1",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  chipText: { fontSize: 14, color: "#444" },

  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 28,
    marginBottom: 18,
  },
  actionBox: {
    width: width * 0.2,
    height: width * 0.2,
    backgroundColor: "#F8F8F8",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },
  actionText: { fontWeight: "600", color: "#333", fontSize: 13 },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 25,
    marginBottom: 10,
  },

  placeholderCard: {
    height: 120,
    backgroundColor: "#F8F8F8",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  placeholderText: { color: "#777", fontSize: 14 },

  aiButton: {
    position: "absolute",
    bottom: 34,
    right: 22,
    backgroundColor: PEACH,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  aiButtonText: { color: "#fff", fontWeight: "700", fontSize: 15 },
});
