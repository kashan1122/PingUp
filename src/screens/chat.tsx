import React, { useState } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import MessageBubble from "../components/message_bubble";
import MessageInput from "../components/message_input";

const initialMessages = [
  { id: "1", text: "Hello!", sender: "other" },
  { id: "2", text: "Hi 👋", sender: "me" },
];

export default function ChatScreen() {
  const [messages, setMessages] = useState(initialMessages);

  const sendMessage = (text: string) => {
    setMessages([
      ...messages,
      { id: Date.now().toString(), text, sender: "me" },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.container}>
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MessageBubble message={item} />}
        />
        <MessageInput onSend={sendMessage} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
});
