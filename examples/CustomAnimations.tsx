import React from "react";
import { View, Button, Text } from "react-native";
import { ToastProvider, useToast } from "..";

function CustomAnimationDemo() {
  const { showToast } = useToast();

  return (
    <View style={{ padding: 20, gap: 20 }}>
      <Button
        title="Pulse Animation"
        onPress={() =>
          showToast({
            message: "Pulsing...",
            animationType: "pulse",
            color: "#A56CFF",
            textColor: "#FFF",
          })
        }
      />

      <Button
        title="Slide Animation"
        onPress={() =>
          showToast({
            message: "Sliding in!",
            animationType: "slide",
            color: "#00C4B4",
            textColor: "#FFF",
          })
        }
      />

      <Button
        title="Custom Icon"
        onPress={() =>
          showToast({
            message: "Custom Icon Toast!",
            animationType: "fade",
            icon: <Text style={{ fontSize: 22 }}>✨</Text>,
            color: "#222",
            textColor: "#FFF",
          })
        }
      />
    </View>
  );
}

export default function CustomAnimations() {
  return (
    <ToastProvider>
      <CustomAnimationDemo />
    </ToastProvider>
  );
}
