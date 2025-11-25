import type { ReactNode } from "react";

export interface ToastOptions {
  message: string;
  type?: "success" | "error" | "info" | "warning" | "custom";
  duration?: number; // in ms
  position?: "top" | "bottom" | "center";
  animationType?: "pulse" | "slide" | "fade";
  color?: string;
  textColor?: string;
  icon?: ReactNode; 
  onPress?: () => void;
}
