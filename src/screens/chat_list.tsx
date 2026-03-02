import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";

const chats = [
  {
    id: "1",
    name: "Ali Khan",
    lastMessage: "Hey bro, how are you?",
    time: "10:45 PM",
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    id: "2",
    name: "Sara Ahmed",
    lastMessage: "Let’s meet tomorrow",
    time: "9:12 PM",
    avatar: "https://i.pravatar.cc/150?img=2",
  },
];

export default function ChatListScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={chats}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.chatItem}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <View style={styles.textContainer}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.message}>{item.lastMessage}</Text>
            </View>
            <Text style={styles.time}>{item.time}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  chatItem: {
    flexDirection: "row",
    padding: 15,
    alignItems: "center",
    borderBottomWidth: 0.5,
    borderColor: "#ddd",
  },
  avatar: { width: 50, height: 50, borderRadius: 25 },
  textContainer: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: "600" },
  message: { color: "#777", marginTop: 3 },
  time: { fontSize: 12, color: "#999" },
});
