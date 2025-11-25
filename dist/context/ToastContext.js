import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createContext, useContext, useState, useCallback } from "react";
import ToastContainer from "../components/ToastContainer";
const ToastContext = createContext({
    showToast: () => { },
    hideToast: () => { }
});
export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);
    const showToast = useCallback((options) => {
        setToasts((prev) => [...prev, options]);
        if (options.duration !== 0) {
            setTimeout(() => {
                setToasts((prev) => prev.filter((t) => t !== options));
            }, options.duration || 3000);
        }
    }, []);
    const hideToast = useCallback(() => {
        setToasts([]);
    }, []);
    return (_jsxs(ToastContext.Provider, { value: { showToast, hideToast }, children: [children, _jsx(ToastContainer, { toasts: toasts })] }));
};
export const useToast = () => useContext(ToastContext);
