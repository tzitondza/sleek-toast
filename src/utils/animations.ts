import { Platform } from "react-native";
import { useEffect } from "react";
import Animated, { useSharedValue, withSpring, withTiming } from "react-native-reanimated";
import { motion } from "framer-motion";

/**
 * Hook for React Native pulse animation
 */
export const usePulseAnimation = (initial = 0.8, scaleTo = 1.1) => {
  const scale = useSharedValue(initial);

  useEffect(() => {
    scale.value = withSpring(scaleTo, {}, () => {
      scale.value = withSpring(initial);
    });
  }, []);

  return scale;
};

/**
 * Get initial animation props for web (framer-motion)
 */
export const getWebAnimation = (animationType: "fade" | "slide" | "pulse") => {
  switch (animationType) {
    case "fade":
      return { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };
    case "slide":
      return { initial: { y: -20, opacity: 0 }, animate: { y: 0, opacity: 1 }, exit: { y: -20, opacity: 0 } };
    case "pulse":
      return { initial: { scale: 0.8, opacity: 0 }, animate: { scale: 1, opacity: 1 }, exit: { scale: 0.9, opacity: 0 } };
    default:
      return { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };
  }
};
