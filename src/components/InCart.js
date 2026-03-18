import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { svg } from '../svg';
import { theme } from '../constants';

/**
 * A simple UI component to show a cart icon. Its appearance can change
 * based on whether the item is in the cart.
 * @param {{ onPress: () => void, isInCart: boolean }} props
 */
const InCart = ({ onPress, isInCart }) => {
    return (
        <TouchableOpacity
            style={styles.container}
            onPress={onPress}
        >
            {/* The SVG can now be controlled by the `isInCart` prop */}
            <svg.ItemBagSvg
                iconColor={isInCart ? theme.COLORS.accent : theme.COLORS.white}
                
            />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 8,
        position: 'absolute',
        right: 0,
        top: 45, // Adjusted slightly to not overlap with Favorite
    },
});

export default InCart;