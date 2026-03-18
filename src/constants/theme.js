import { Dimensions } from "react-native";
import reducer from "../store/tabSlice";

const { width, height } = Dimensions.get("window");

const COLORS = {
    black: "#111111",
    white: "#FFFFFF",
    gray1: "#626262",
    lightGray: "#BABABA",
    accent: "#F4303C",
    lightBlue1: "#DBE3F5",
    lightBlue2: "#EBF2FC",
    green: "#00824B",
    transparent: "transparent",
    red: "#F2F2F2",
    red1: "#F4303C",
};

// --- START OF CHANGES ---

const FONTS = {
    // We remove 'fontFamily' and use 'fontWeight' instead.
    // React Native will default to the system font.
    H1: {
        fontWeight: '700', // Equivalent to Fizibox_700Bold
        fontSize: 32,
        lineHeight: 32 * 1.2,
    },
    H2: {
        fontWeight: '700', // Equivalent to Fizibox_700Bold
        fontSize: 22,
        lineHeight: 22 * 1.2,
    },
    H3: {
        fontWeight: '700', // Equivalent to Fizibox_700Bold
        fontSize: 20,
        lineHeight: 20 * 1.2,
    },
    H4: {
        fontWeight: '600', // Equivalent to Fizibox_600SemiBold
        fontSize: 18,
        lineHeight: 18 * 1.2,
    },
    H5: {
        fontWeight: '600', // Equivalent to Fizibox_600SemiBold
        fontSize: 16,
        lineHeight: 16 * 1.2,
    },
    // We keep these definitions so you don't have to change them elsewhere,
    // but now they just apply a font weight.
    Fizibox_400Regular: {
        fontWeight: '400', // or 'normal'
    },
    Fizibox_600SemiBold: {
        fontWeight: '600',
    },
    Fizibox_700Bold: {
        fontWeight: '700', // or 'bold'
    },
};

// --- END OF CHANGES ---

const SIZES = {
    width,
    height,
};

const theme = {
    COLORS,
    FONTS,
    SIZES,
};

export { theme };