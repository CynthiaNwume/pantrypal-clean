import React from "react";
import { StyleSheet, Text, View } from "react-native";

const fallbackColors = ["#FFE8E0", "#FFF4CC", "#EAF8E6", "#E7F0FF"];

export default function PantryCard({ item }: { item: any }) {
  const bg = fallbackColors[item.name.length % fallbackColors.length];

  return (
    <View style={[styles.card, { backgroundColor: bg }]}>
      {/* If you later add images, use: <Image /> */}
      <Text style={styles.name}>{item.name}</Text>

      <Text style={styles.qty}>
        {item.quantity} {item.unit}
      </Text>

      {item.expires_at && (
        <View style={styles.expiryBadge}>
          <Text style={styles.expiryText}>
            Expires {new Date(item.expires_at).toLocaleDateString()}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 15,
    gap: 10,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
  },
  qty: {
    fontSize: 14,
    color: "#444",
  },
  expiryBadge: {
    marginTop: 5,
    backgroundColor: "rgba(0,0,0,0.08)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    alignSelf: "flex-start",
  },
  expiryText: {
    fontSize: 11,
    color: "#333",
  },
});
