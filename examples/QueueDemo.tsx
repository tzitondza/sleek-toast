import React from "react";
import { View, Button } from "react-native";
import { ToastProvider, useToast } from "..";

function QueueTester() {
  const { showToast } = useToast();

  const sendManyToasts = () => {
    const messages = [
      "First toast!",
      "Second toast!",
      "Third toast!",
      "Fourth toast!",
      "Fifth toast!"
    ];

    messages.forEach((msg, index) => {
      setTimeout(() => {
        showToast({
          message: msg,
          type: "info",
          animationType: "slide",
        });
      }, index * 800);
    });
  };

  return (
    <View style={{ padding: 20, gap: 20 }}>
      <Button title="Show Toast Queue" onPress={sendManyToasts} />
    </View>
  );
}

export default function QueueDemo() {
  return (
    <ToastProvider>
      <QueueTester />
    </ToastProvider>
  );
}
