export const toastColors = {
    success: "#4CAF50",
    error: "#F44336",
    warning: "#FF9800",
    info: "#2196F3",
    default: "#333"
};
/**
 * resolveColor - returns the final color for the toast
 * @param color - user provided color
 * @param type - toast type: success | error | warning | info
 */
export const resolveColor = (color, type) => {
    if (color)
        return color;
    return toastColors[type || "default"] || toastColors.default;
};
