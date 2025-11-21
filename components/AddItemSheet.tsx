import BottomSheet from "@gorhom/bottom-sheet";
import DateTimePicker from "@react-native-community/datetimepicker";
import React, { forwardRef, useMemo, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity
} from "react-native";
import { supabase } from "../lib/supabase";

const PEACH = "#F3A683";

const AddItemSheet = forwardRef<BottomSheet>((props, ref) => {
  const snapPoints = useMemo(() => ["1%", "65%"], []);

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState("");
  const [expiresAt, setExpiresAt] = useState<Date | null>(null);
  const [showPicker, setShowPicker] = useState(false);

  async function addItem() {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;

    await supabase.from("pantry_items").insert({
      name,
      quantity: Number(quantity),
      unit,
      expires_at: expiresAt?.toISOString() || null,
      user_id: user.id,
    });

    // reset fields
    setName("");
    setQuantity("");
    setUnit("");
    setExpiresAt(null);

    // close sheet after save
    // @ts-ignore
    ref.current?.close();
  }

  return (
    <BottomSheet ref={ref} index={0} snapPoints={snapPoints} enablePanDownToClose>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Add Pantry Item</Text>

        <Text style={styles.label}>Item Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="e.g. Chicken Breast"
        />

        <Text style={styles.label}>Quantity</Text>
        <TextInput
          style={styles.input}
          value={quantity}
          onChangeText={setQuantity}
          keyboardType="numeric"
          placeholder="e.g. 2"
        />

        <Text style={styles.label}>Unit</Text>
        <TextInput
          style={styles.input}
          value={unit}
          onChangeText={setUnit}
          placeholder="e.g. lbs, pack, pcs"
        />

        <Text style={styles.label}>Expiry</Text>
        <TouchableOpacity
          style={styles.dateBtn}
          onPress={() => setShowPicker(true)}
        >
          <Text style={styles.dateText}>
            {expiresAt ? expiresAt.toDateString() : "Select date"}
          </Text>
        </TouchableOpacity>

        {showPicker && (
          <DateTimePicker
            value={expiresAt || new Date()}
            mode="date"
            onChange={(event, date) => {
              setShowPicker(false);
              if (date) setExpiresAt(date);
            }}
          />
        )}

        <TouchableOpacity style={styles.saveBtn} onPress={addItem}>
          <Text style={styles.saveText}>Add Item</Text>
        </TouchableOpacity>
      </ScrollView>
    </BottomSheet>
  );
});

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 18,
  },
  label: {
    marginTop: 12,
    marginBottom: 5,
    fontWeight: "600",
    fontSize: 14,
  },
  input: {
    backgroundColor: "#f4f4f4",
    padding: 14,
    borderRadius: 12,
    fontSize: 15,
  },
  dateBtn: {
    backgroundColor: "#f4f4f4",
    padding: 14,
    borderRadius: 12,
  },
  dateText: {
    color: "#555",
  },
  saveBtn: {
    backgroundColor: PEACH,
    padding: 15,
    marginTop: 25,
    borderRadius: 12,
    alignItems: "center",
  },
  saveText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});

export default AddItemSheet;
