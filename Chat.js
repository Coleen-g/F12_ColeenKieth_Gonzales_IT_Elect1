import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  Keyboard,
  Animated,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Chat({ onBack }) {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [keyboardHeight] = useState(new Animated.Value(0));

  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", (e) => {
      Animated.timing(keyboardHeight, {
        toValue: e.endCoordinates.height,
        duration: 200,
        useNativeDriver: false,
      }).start();
    });

    const hideSub = Keyboard.addListener("keyboardDidHide", () => {
      Animated.timing(keyboardHeight, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const sendMessage = () => {
    if (inputText.trim()) {
      setMessages((prev) => [
        { id: Date.now().toString(), text: inputText },
        ...prev,
      ]);
      setInputText("");
      Keyboard.dismiss();
    }
  };

  return (
    <View style={styles.container}>
      {/* 🔹 Fixed Header */}
      <View style={styles.header}>
        <View style={styles.leftHeader}>
          <TouchableOpacity onPress={onBack}>
            <Ionicons name="arrow-back" size={28} color="#fff" />
          </TouchableOpacity>
          <Image source={require("./assets/pic.jpg")} style={styles.profileImage} />
          <Text style={styles.userName}>Coleen</Text>
        </View>

        <View style={styles.rightHeader}>
          <Ionicons name="call-outline" size={24} color="#fff" style={styles.icon} />
          <Ionicons name="videocam-outline" size={24} color="#fff" style={styles.icon} />
          <Ionicons name="information-circle-outline" size={24} color="#fff" />
        </View>
      </View>

      {/* 🔹 Messages */}
      <FlatList
        data={messages}
        inverted
        renderItem={({ item }) => (
          <View style={styles.messageContainer}>
            <Text style={styles.message}>{item.text}</Text>
          </View>
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.chatList}
      />

      {/* 🔹 Input Bar */}
      <Animated.View
        style={[styles.inputBar, { marginBottom: keyboardHeight }]}
      >
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Type a message..."
          placeholderTextColor="#999"
        />
        <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
          <Ionicons name="send" size={22} color="#fff" />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 100,
    backgroundColor: "#1877F2",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 40,
    paddingHorizontal: 15,
    zIndex: 5,
    elevation: 5,
  },

  leftHeader: { flexDirection: "row", alignItems: "center" },
  profileImage: { width: 40, height: 40, borderRadius: 50, marginLeft: 10 },
  userName: { color: "#fff", fontSize: 18, fontWeight: "bold", marginLeft: 8 },
  rightHeader: { flexDirection: "row", alignItems: "center" },
  icon: { marginHorizontal: 8 },

  chatList: { paddingTop: 110, paddingBottom: 80 },

  messageContainer: {
    backgroundColor: "#DCF8C6",
    alignSelf: "flex-start",
    marginVertical: 5,
    marginHorizontal: 10,
    padding: 10,
    borderRadius: 10,
    maxWidth: "80%",
  },
  message: { fontSize: 16 },

  inputBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  input: {
    flex: 1,
    height: 40,
    backgroundColor: "#f1f1f1",
    borderRadius: 20,
    paddingHorizontal: 15,
    fontSize: 15,
  },
  sendButton: {
    marginLeft: 8,
    backgroundColor: "#1877F2",
    borderRadius: 50,
    padding: 8,
  },
});