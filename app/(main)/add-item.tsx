// app/(main)/add-item.tsx
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function AddItemScreen() {
  const { name, brand, image, barcode } = useLocalSearchParams<{
    name?: string;
    brand?: string;
    image?: string;
    barcode?: string;
  }>();

  const [itemName, setItemName] = useState(name || "");
  const [itemBrand, setItemBrand] = useState(brand || "");

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Add Pantry Item</Text>

      {image ? (
        <Image source={{ uri: image }} style={styles.image} />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>No image found</Text>
        </View>
      )}

      <Text style={styles.label}>Item Name</Text>
      <TextInput
        placeholder="Enter item name"
        style={styles.input}
        value={itemName}
        onChangeText={setItemName}
      />

      <Text style={styles.label}>Brand</Text>
      <TextInput
        placeholder="Enter brand"
        style={styles.input}
        value={itemBrand}
        onChangeText={setItemBrand}
      />

      <Text style={styles.barcode}>Barcode: {barcode}</Text>

      <TouchableOpacity
        style={styles.saveButton}
        onPress={() => {
          // Later: save to Supabase
          router.back();
        }}
      >
        <Text style={styles.saveText}>Save Item</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 22,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 16,
    marginBottom: 20,
  },
  placeholder: {
    width: "100%",
    height: 180,
    backgroundColor: "#eee",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  placeholderText: {
    color: "#888",
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#555",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
  },
  barcode: {
    color: "#888",
    marginBottom: 20,
  },
  saveButton: {
    backgroundColor: "#F3A683",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  saveText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
