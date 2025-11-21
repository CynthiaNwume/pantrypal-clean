import BottomSheet from "@gorhom/bottom-sheet";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import MasonryList from "react-native-masonry-list";
import AddItemSheet from "../../components/AddItemSheet";
import PantryCard from "../../components/PantryCard";
import { supabase } from "../../lib/supabase";

export default function PantryScreen() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const sheetRef = React.useRef<BottomSheet>(null);

  useEffect(() => {
    loadItems();
  }, []);

  async function loadItems() {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;

    let { data } = await supabase
      .from("pantry_items")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    setItems(data || []);
    setLoading(false);
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.header}>Your Pantry</Text>

      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 30 }} />
      ) : (
        <MasonryList
            data={items}
            keyExtractor={(item: any) => item.id}
            renderItem={({ item }: { item: any }) => <PantryCard item={item} />}
            numColumns={2}
             showsVerticalScrollIndicator={false}
        />

      )}

      <AddItemSheet ref={sheetRef} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 20,
  },
});
