// app/(main)/assistant.tsx
import React, { useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useAI } from "../../hooks/useAI";

export default function AssistantScreen() {
  const { askAI, isLoading } = useAI();

  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I'm your AI kitchen assistant 🔥\nWhat are you in the mood for today?" }
  ]);
  const [input, setInput] = useState("");

  async function sendMessage() {
    if (!input.trim()) return;

    const userMessage = input.trim();

    setMessages((prev) => [...prev, { from: "user", text: userMessage }]);
    setInput("");

    const prompt = `
You are PantryPal AI.
User said: "${userMessage}".

Your job:
- Give 3-5 meals based on mood, ingredients, allergies, cuisine
- Suggest substitutions
- Provide cooking steps
- Keep answers short, friendly, helpful

Return only the answer.
`;

    const aiResponse = await askAI(prompt);

    setMessages((prev) => [...prev, { from: "bot", text: aiResponse }]);
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.chat} contentContainerStyle={{ paddingBottom: 140 }}>
        {messages.map((m, i) => (
          <View
            key={i}
            style={[
              styles.bubble,
              m.from === "user" ? styles.userBubble : styles.botBubble
            ]}
          >
            <Text style={styles.text}>{m.text}</Text>
          </View>
        ))}

        {isLoading && (
          <View style={styles.loadingBubble}>
            <ActivityIndicator color="#F3A683" />
            <Text style={{ color: "#555", marginLeft: 6 }}>Thinking...</Text>
          </View>
        )}
      </ScrollView>

      {/* INPUT AREA */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Ask something..."
          placeholderTextColor="#AAA"
          value={input}
          onChangeText={setInput}
        />

        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={{ color: "#fff", fontWeight: "700" }}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const PEACH = "#F3A683";

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  chat: { padding: 20 },

  bubble: {
    maxWidth: "85%",
    padding: 14,
    borderRadius: 18,
    marginBottom: 12
  },
  userBubble: {
    backgroundColor: PEACH,
    alignSelf: "flex-end"
  },
  botBubble: {
    backgroundColor: "#f2f2f2",
    alignSelf: "flex-start"
  },
  text: {
    fontSize: 15,
    color: "#1A1A1A"
  },

  loadingBubble: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEE",
    padding: 10,
    borderRadius: 16,
    width: 100
  },

  inputRow: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    flexDirection: "row",
    padding: 16,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#eee"
  },

  input: {
    flex: 1,
    backgroundColor: "#f7f7f7",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20
  },

  sendBtn: {
    marginLeft: 10,
    backgroundColor: PEACH,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 20
  }
});
