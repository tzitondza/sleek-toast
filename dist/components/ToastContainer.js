import { jsx as _jsx } from "react/jsx-runtime";
import { View, StyleSheet, Platform } from "react-native";
import ToastMessage from "./ToastMessage";
const ToastContainer = ({ toasts }) => {
    return (_jsx(View, { pointerEvents: "box-none", style: styles.container, children: toasts.map((toast, index) => (_jsx(ToastMessage, { ...toast }, index))) }));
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
