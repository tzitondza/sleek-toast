import React from "react";
import { View, Button } from "react-native";
import { ToastProvider, useToast } from "..";

function DemoButtons() {
  const { showToast } = useToast();

  return (
    <View style={{ padding: 20, gap: 20 }}>
      <Button
        title="Show Success Toast"
        onPress={() =>
          showToast({
            message: "Operation successful!",
            type: "success",
          })
        }
      />

      <Button
        title="Show Error Toast"
        onPress={() =>
          showToast({
            message: "Something went wrong!",
            type: "error",
          })
        }
      />
    </View>
  );
}

export default function BasicUsage() {
  return (
    <ToastProvider>
      <DemoButtons />
    </ToastProvider>
  );
}
