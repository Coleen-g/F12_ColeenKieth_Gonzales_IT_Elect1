import React from "react";
import { SafeAreaView } from "react-native";
import Chat from "./Chat";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Chat />
    </SafeAreaView>
  );
}