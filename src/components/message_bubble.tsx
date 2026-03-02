import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function MessageBubble({ message }: any) {
  const isMe = message.sender === "me";

  return (
    <View style={[styles.container, isMe ? styles.right : styles.left]}>
      <Text style={isMe ? styles.myText : styles.otherText}>
        {message.text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    maxWidth: "75%",
    padding: 10,
    margin: 8,
    borderRadius: 15,
  },
  left: {
    backgroundColor: "#fff",
    alignSelf: "flex-start",
  },
  right: {
    backgroundColor: "#4A90E2",
    alignSelf: "flex-end",
  },
  myText: { color: "#fff" },
  otherText: { color: "#000" },
});
