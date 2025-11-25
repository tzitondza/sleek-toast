import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { ToastOptions } from "../../index";

import { motion } from "framer-motion";
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming } from "react-native-reanimated";

const ToastMessage: React.FC<ToastOptions> = ({
  message,
  type = "info",
  animationType = "fade",
  color,
  textColor = "#fff",
  onPress
}) => {

  // Web (Framer Motion)
  if (Platform.OS === "web") {
    return (
      <motion.div
        initial={{ opacity: 0, y: animationType === "slide" ? -20 : 0, scale: animationType === "pulse" ? 0.8 : 1 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        style={{
          backgroundColor: color || defaultColor(type),
          color: textColor,
          padding: 16,
          borderRadius: 10,
          marginBottom: 10,
          cursor: onPress ? "pointer" : "default"
        }}
        onClick={onPress}
      >
        {message}
      </motion.div>
    );
  }

  // React Native
  const scale = useSharedValue(0.8);
  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: withTiming(1)
  }));

  React.useEffect(() => {
    if (animationType === "pulse") {
      scale.value = withSpring(1.1, {}, () => {
        scale.value = withSpring(1);
      });
    }
  }, []);

  return (
    <TouchableOpacity onPress={onPress}>
      <Animated.View style={[styles.toast, style, { backgroundColor: color || defaultColor(type) }]}>
        <Text style={{ color: textColor }}>{message}</Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

const defaultColor = (type: string) => {
  switch (type) {
    case "success": return "#4CAF50";
    case "error": return "#F44336";
    case "warning": return "#FF9800";
    case "info": return "#2196F3";
    default: return "#333";
  }
};

const styles = StyleSheet.create({
  toast: {
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    minWidth: 200,
    justifyContent: "center",
    alignItems: "center"
  }
});

export default ToastMessage;
