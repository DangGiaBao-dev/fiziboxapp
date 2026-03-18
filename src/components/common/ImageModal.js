import React from 'react';
import { Modal, View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg'; // <-- Import Svg and Path
import { theme } from '../../constants'; // <-- Import theme for default color

// --- START: SVG Icon defined directly in the file ---
/**
 * A simple, reusable "X" icon for closing modals or dismissing views.
 * Defined locally as it's only used by this modal component.
 */
const CloseIcon = ({
    size = 24,
    color = theme.COLORS.white, // Default to white for a dark modal background
    strokeWidth = 2.5
}) => (
    <Svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
    >
        <Path
            d="M18 6L6 18M6 6l12 12" // Path for an "X" shape
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);
// --- END: SVG Icon definition ---

const ImageModal = ({ visible, imageUrl, onClose }) => {
    return (
        <Modal
            animationType="fade"
            transparent={false}
            visible={visible}
            onRequestClose={onClose}
        >
            <SafeAreaView style={styles.container}>
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                    {/* Use the locally defined CloseIcon component */}
                    <CloseIcon size={28} color="white" />
                </TouchableOpacity>
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: imageUrl }}
                        style={styles.image}
                        resizeMode="contain"
                    />
                </View>
            </SafeAreaView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeButton: {
        position: 'absolute',
        top: 60, // Positioned for SafeAreaView on iOS
        right: 20,
        zIndex: 10,
        padding: 10,
        backgroundColor: 'rgba(0,0,0,0.3)', // Optional: subtle background for better visibility
        borderRadius: 50,
    },
    imageContainer: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    image: {
        width: '100%',
        height: '100%',
    },
});

export default ImageModal;