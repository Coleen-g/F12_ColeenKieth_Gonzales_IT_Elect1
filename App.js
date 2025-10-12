import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Chat from "./Chat";

export default function App() {
  const [showChat, setShowChat] = useState(false);

  const handleBack = () => {
    setShowChat(false);
  };

  if (showChat) {
    return <Chat onBack={handleBack} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to InsideTMC Chat</Text>
      <TouchableOpacity style={styles.button} onPress={() => setShowChat(true)}>
        <Text style={styles.buttonText}>Go to Chat</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E5E5E5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  button: {
    backgroundColor: "#4CAF50",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
    elevation: 4,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});