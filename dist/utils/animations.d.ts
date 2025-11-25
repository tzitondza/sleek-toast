/**
 * Hook for React Native pulse animation
 */
export declare const usePulseAnimation: (initial?: number, scaleTo?: number) => import("react-native-reanimated").SharedValue<number>;
/**
 * Get initial animation props for web (framer-motion)
 */
export declare const getWebAnimation: (animationType: "fade" | "slide" | "pulse") => {
    initial: {
        opacity: number;
        y?: undefined;
        scale?: undefined;
    };
    animate: {
        opacity: number;
        y?: undefined;
        scale?: undefined;
    };
    exit: {
        opacity: number;
        y?: undefined;
        scale?: undefined;
    };
} | {
    initial: {
        y: number;
        opacity: number;
        scale?: undefined;
    };
    animate: {
        y: number;
        opacity: number;
        scale?: undefined;
    };
    exit: {
        y: number;
        opacity: number;
        scale?: undefined;
    };
} | {
    initial: {
        scale: number;
        opacity: number;
        y?: undefined;
    };
    animate: {
        scale: number;
        opacity: number;
        y?: undefined;
    };
    exit: {
        scale: number;
        opacity: number;
        y?: undefined;
    };
};
//# sourceMappingURL=animations.d.ts.map