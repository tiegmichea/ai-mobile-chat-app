import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from "react-native";

export default function App() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi 👋 I am your AI chatbot" }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔗 Replace this with your backend URL
  const BACKEND_URL = "https://your-backend-url.com/chat";

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", text: input };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(BACKEND_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({
            role: m.role,
            content: m.text
          }))
        })
      });

      const data = await res.json();

      const botMessage = {
        role: "assistant",
        text: data.reply || "No response"
      };

      setMessages([...updatedMessages, botMessage]);

    } catch (error) {
      setMessages([
        ...updatedMessages,
        { role: "assistant", text: "Error: cannot connect to server" }
      ]);
    }

    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Chat Bot 🤖</Text>

      <ScrollView style={styles.chat}>
        {messages.map((msg, i) => (
          <View
            key={i}
            style={[
              styles.msg,
              msg.role === "user" ? styles.user : styles.bot
            ]}
          >
            <Text style={styles.text}>{msg.text}</Text>
          </View>
        ))}
      </ScrollView>

      {loading && <Text style={styles.loading}>Thinking...</Text>}

      <View style={styles.inputBox}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Type a message..."
          style={styles.input}
        />

        <TouchableOpacity style={styles.btn} onPress={sendMessage}>
          <Text style={styles.btnText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 20
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10
  },
  chat: {
    flex: 1
  },
  msg: {
    padding: 10,
    marginVertical: 5,
    borderRadius: 10,
    maxWidth: "80%"
  },
  user: {
    backgroundColor: "#2563eb",
    alignSelf: "flex-end"
  },
  bot: {
    backgroundColor: "#334155",
    alignSelf: "flex-start"
  },
  text: {
    color: "#fff"
  },
  loading: {
    color: "#94a3b8",
    marginVertical: 5
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center"
  },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8
  },
  btn: {
    backgroundColor: "#22c55e",
    padding: 10,
    marginLeft: 10,
    borderRadius: 8
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold"
  }
});
