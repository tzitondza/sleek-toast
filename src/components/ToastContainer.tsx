import React from "react";
import { View, StyleSheet, Platform } from "react-native";
import ToastMessage from "./ToastMessage";
import { ToastOptions } from "../../index";

interface ToastContainerProps {
  toasts: ToastOptions[];
}

const ToastContainer: React.FC<ToastContainerProps> = ({ toasts }) => {
  return (
    <View pointerEvents="box-none" style={styles.container}>
      {toasts.map((toast, index) => (
        <ToastMessage key={index} {...toast} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    width: "100%",
    top: Platform.OS === "web" ? 0 : 40,
    alignItems: "center",
    zIndex: 9999,
  }
});

export default ToastContainer;
