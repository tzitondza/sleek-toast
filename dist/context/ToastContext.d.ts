import React from "react";
import { ToastOptions } from "../types";
interface ToastContextProps {
    showToast: (options: ToastOptions) => void;
    hideToast: () => void;
}
export declare const ToastProvider: React.FC<{
    children: React.ReactNode;
}>;
export declare const useToast: () => ToastContextProps;
export {};
//# sourceMappingURL=ToastContext.d.ts.map