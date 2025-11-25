import * as React from "react"; 
import { ReactNode } from "react";

export interface ToastOptions {
  message: string;
  type?: "success" | "error" | "info" | "warning" | "custom";
  duration?: number;
  position?: "top" | "bottom" | "center";
  animationType?: "pulse" | "slide" | "fade";
  color?: string;
  textColor?: string;
  icon?: React.ReactNode;
  onPress?: () => void;
}


export interface ToastProviderProps {
  children: ReactNode;
}

export const ToastProvider: (props: ToastProviderProps) => React.ReactElement;
export const useToast: () => {
  showToast: (options: ToastOptions) => void;
  hideToast: () => void;
};
