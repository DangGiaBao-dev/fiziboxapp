import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { showMessage } from 'react-native-flash-message';

// --- Local & Redux Imports ---
import { components } from '..'; // Assumes an index.js in /components
import { svg } from '../../svg';
import { theme } from '../../constants';
import { getActivePrice, getOriginalPrice, calculateAverageRating, getPrimaryImage } from '../../utils/productUtils';
import { addToWishlist, removeFromWishlist } from '../../store/wishlistSlice';
import { addToCart } from '../../store/cartSlice';

/**
 * A "smart" card component that displays a product summary and handles user interactions.
 * @param {{ product: object, cardStyle?: object }} props
 */
const ProductCard = ({ product, cardStyle }) => {
    const navigation = useNavigation();
    const dispatch = useDispatch();

    const wishlist = useSelector(state => state.wishlist.list);
    const cart = useSelector(state => state.cart.list);

    // --- Derived State (calculating values based on Redux state) ---
    const isWishlisted = wishlist.some(item => item.productId === product.documentId);
    // Check if any variant of this specific product is in the cart
    const isInCart = cart.some(item => item.productId === product.documentId);

    // --- Data Processing ---
    const finalPrice = getActivePrice(product);
    const originalPrice = getOriginalPrice(product);
    const { average, totalRatings } = calculateAverageRating(product.Ratings);
    //const thumbImage = getPrimaryImage(product.Images);
    //const thumbImage = getPrimaryImage(product.Images[0]?.URL);
    const thumbImage = product.Images[0]?.URL;
    // --- Event Handlers (The Logic) ---
    const handleProductPress = () => {
        navigation.navigate("Product", { productId: product.documentId });
    };

    const handleWishlistToggle = () => {
        const wishlistItem = {
            productId: product.documentId,
            name: product.Name,
            image: thumbImage,
            originalPrice,
            finalPrice,
            averageRating: average,
            totalRatings

        };
        if (isWishlisted) {
            Alert.alert("Remove from Wishlist", "Are you sure you want to remove this item from your wishlist?", [
                { text: "Cancel", style: "cancel" },
                { text: "OK", onPress: () => dispatch(removeFromWishlist({ productId: product.documentId })) },
            ]);
        } else {
            dispatch(addToWishlist(wishlistItem));
            showMessage({ message: `${product.Name} added to wishlist.`, type: 'success' });
        }
    };

    const handleAddToCartPress = () => {
        // A click on a product card could do one of two things:
        // 1. Add a default variant to the cart directly (complex).
        // 2. Navigate to the Product Detail Page to force variant selection (safer UX).

        // We will implement the safer UX pattern.
        showMessage({
            message: "Please select a size and color to add this item.",
            type: "info",
            icon: "info"
        });
        handleProductPress(); // Navigate to the PDP
    };

    // --- Render ---
    return (
        <TouchableOpacity style={[styles.cardContainer, cardStyle]} onPress={handleProductPress}>
            {thumbImage ? (
                <components.ImageItem
                    // Format the source prop correctly for Base64 data
                    item={{ image: thumbImage }}
                    containerStyle={styles.imageContainer}
                    resizeMode="cover"
                >
                    {originalPrice && <components.Sale />}
                    <components.Favorite isFavorite={isWishlisted} onPress={handleWishlistToggle} />
                    <components.InCart isInCart={isInCart} onPress={handleAddToCartPress} />
                </components.ImageItem>
            ) : (
                // Render a placeholder if there's no image
                <View style={[styles.imageContainer, styles.placeholderImage]}>
                    <svg.ShoppingBagSvg /> {/* Or some other placeholder icon */}
                </View>
            )}

            <View style={styles.infoContainer}>
                <TouchableOpacity style={styles.ratingContainer} onPress={() => navigation.navigate("Reviews", { reviews: product.Reviews })}>
                    <svg.RatingSvg rating={average} />
                    <Text style={styles.ratingText}>({totalRatings})</Text>
                </TouchableOpacity>

                <Text style={styles.productName} numberOfLines={1}>{product.Name}</Text>

                <View style={styles.priceContainer}>
                    {/* Use a ternary operator to explicitly return null when there's no original price */}
                    {originalPrice ? (
                        <Text style={styles.oldPrice}>
                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(originalPrice)}
                        </Text>
                    ) : null}
                    <Text style={styles.price}>
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(finalPrice)}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        width: 190,
        marginRight: 8,
        marginBottom:8,
    },
    imageContainer: {
        width: '100%',
        height: 250,
        marginBottom: 8,
        backgroundColor: theme.COLORS.lightBlue2,
        borderRadius: 8,
    },
    placeholderImage: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme.COLORS.lightBlue1, // A light background for the placeholder
    },
    infoContainer: {
        paddingHorizontal: 4,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    ratingText: {
        ...theme.FONTS.Fizibox_400Regular,
        fontSize: 12,
        color: theme.COLORS.gray1,
        marginLeft: 4,
    },
    productName: {
        ...theme.FONTS.Fizibox_600SemiBold,
        fontSize: 14,
        color: theme.COLORS.black,
        marginBottom: 4,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    price: {
        ...theme.FONTS.Fizibox_700Bold,
        fontSize: 14,
        color: theme.COLORS.black,
    },
    oldPrice: {
        ...theme.FONTS.Fizibox_400Regular,
        fontSize: 14,
        color: theme.COLORS.gray1,
        textDecorationLine: 'line-through',
        marginRight: 8,
    },
});

export default ProductCard;