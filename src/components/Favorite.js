import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { svg } from '../svg';
import { theme } from '../constants';

/**
 * A simple UI component to show a heart/favorite icon.
 * @param {{ onPress: () => void, isFavorite: boolean }} props
 */
const Favorite = ({ onPress, isFavorite }) => {
    return (
        <TouchableOpacity
            style={styles.container}
            onPress={onPress}
        >
            <svg.HeartSvg
                strokeColor={isFavorite ? theme.COLORS.accent : theme.COLORS.gray1}
                fillColor={isFavorite ? theme.COLORS.accent : theme.COLORS.white}
            />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 8,
        position: 'absolute',
        right: 2,
        top: 2,
    },
});

export default Favorite;