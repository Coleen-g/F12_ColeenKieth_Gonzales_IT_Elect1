import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Chat from "./Chat";
import Comment from "./Comment";

export default function App() {
  const [screen, setScreen] = useState("home"); // home, chat, comment

  return (
    <View style={{ flex: 1 }}>
      {screen === "home" && (
        <View style={styles.center}>
          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.7} // gives press/hover-like effect
            onPress={() => setScreen("chat")}
          >
            <Text style={styles.buttonText}>Go to Chat</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, { marginTop: 20 }]}
            activeOpacity={0.7}
            onPress={() => setScreen("comment")}
          >
            <Text style={styles.buttonText}>Go to Comment</Text>
          </TouchableOpacity>
        </View>
      )}

      {screen === "chat" && (
        <View style={{ flex: 1 }}>
          <Chat />
          <TouchableOpacity
            style={[styles.button, { margin: 20 }]}
            activeOpacity={0.7}
            onPress={() => setScreen("home")}
          >
            <Text style={styles.buttonText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      )}

      {screen === "comment" && (
        <View style={{ flex: 1 }}>
          <Comment />
          <TouchableOpacity
            style={[styles.button, { margin: 20 }]}
            activeOpacity={0.7}
            onPress={() => setScreen("home")}
          >
            <Text style={styles.buttonText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: 'gray',
  },
  button: {
    backgroundColor: "#4CAF50",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10, // rounded corners
    elevation: 3, // shadow (Android)
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});