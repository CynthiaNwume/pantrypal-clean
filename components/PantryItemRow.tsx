import React from "react";
import {
    Animated,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { Swipeable } from "react-native-gesture-handler";
import { supabase } from "../lib/supabase";

const PEACH = "#F3A683";

export default function PantryItemRow({
  item,
  onDeleted,
}: {
  item: any;
  onDeleted: () => void;
}) {
  // DELETE ITEM
  async function deleteItem() {
    await supabase.from("pantry_items").delete().eq("id", item.id);
    onDeleted();
  }

  const renderRightActions = (progress: Animated.AnimatedInterpolation<string | number>) => {
    return (
      <TouchableOpacity style={styles.deleteButton} onPress={deleteItem}>
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    );
  };

  return (
    <Swipeable renderRightActions={renderRightActions}>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{item.name}</Text>

          {item.expires_at && (
            <Text style={styles.expiry}>
              Expires {new Date(item.expires_at).toDateString()}
            </Text>
          )}
        </View>

        <Text style={styles.qty}>
          {item.quantity} {item.unit}
        </Text>
      </View>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: "#fff",
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: "#eee",
    flexDirection: "row",
    alignItems: "center",
  },
  name: {
    fontSize: 17,
    fontWeight: "600",
  },
  expiry: {
    fontSize: 13,
    color: "#777",
    marginTop: 3,
  },
  qty: {
    fontWeight: "600",
    color: "#333",
  },
  deleteButton: {
    backgroundColor: PEACH,
    justifyContent: "center",
    alignItems: "center",
    width: 90,
    marginVertical: 4,
    borderRadius: 10,
  },
  deleteText: {
    color: "#fff",
    fontWeight: "700",
  },
});
