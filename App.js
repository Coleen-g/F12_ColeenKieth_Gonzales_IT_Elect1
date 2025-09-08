import React, { useState } from "react";
import { View, Button } from "react-native";
import Chat from "./Chat";
import Comment from "./Comment";

export default function App() {
  const [screen, setScreen] = useState("home"); // home, chat, comment

  return (
    <View style={{ flex: 1 }}>
      {screen === "home" && (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Button title="Go to Chat" onPress={() => setScreen("chat")} />
          <View style={{ marginTop: 20 }}>
            <Button title="Go to Comment" onPress={() => setScreen("comment")} />
          </View>
        </View>
      )}

      {screen === "chat" && (
        <View style={{ flex: 1 }}>
          <Chat />
          <Button title="Back to Home" onPress={() => setScreen("home")} />
        </View>
      )}

      {screen === "comment" && (
        <View style={{ flex: 1 }}>
          <Comment />
          <Button title="Back to Home" onPress={() => setScreen("home")} />
        </View>
      )}
    </View>
  );
}

