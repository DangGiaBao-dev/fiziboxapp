import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getBestSellers } from '../../services/productService';
import { getActivePrice, calculateAverageRating, getPrimaryImage } from '../../utils/productUtils';
import { components } from '..';
import { theme } from '../../constants';
import { svg } from '../../svg';

const BestSellerCard = ({ product, onPress }) => {
    const price = getActivePrice(product.Prices);
    const { average, totalRatings } = calculateAverageRating(product.Ratings);
    const imageUrl = getPrimaryImage(product.Images);

    const isSale = product.is_sale === true;

    return (
        <TouchableOpacity style={styles.cardContainer} onPress={onPress}>
            <components.ImageItem
                item={{ image: imageUrl }}
                containerStyle={styles.imageContainer}
                resizeMode="cover"
            >
                {isSale && <components.Sale />}
                {/* Wishlist icon */}
                <components.Favorite item={product} />
                {/* Cart icon */}
                <components.InCart item={product} />
            </components.ImageItem>
            <View style={styles.infoContainer}>
                <View style={styles.ratingContainer}>
                    <svg.RatingSvg rating={average} />
                    <Text style={styles.ratingText}>({totalRatings})</Text>
                </View>
                <Text style={styles.productName} numberOfLines={1}>{product.Name}</Text>
                <Text style={styles.price}>
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

const BestSeller = () => {
    const navigation = useNavigation();
    const [bestSellers, setBestSellers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            const data = await getBestSellers();
            setBestSellers(data);
            setIsLoading(false);
        };
        fetchData();
    }, []);

    const handleViewAllPress = () => {
        navigation.navigate("Shop", {
            title: "Best Sellers",
            filterKey: "bestseller"
        });
    };

    const handleProductPress = (product) => {
        navigation.navigate("Product", {
            productId: product.documentId,
        });
    };

    if (isLoading) {
        return (
            <View style={styles.loaderContainer}>
                <ActivityIndicator size="large" color={theme.COLORS.black} />
            </View>
        );
    }

    return (
        <View style={styles.sectionContainer}>
            <components.ProductCategory
                containerStyle={{ marginHorizontal: 20, marginBottom: 14 }}
                title="Best Sellers"
                onPress={handleViewAllPress}
            />
            <FlatList
                data={bestSellers}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.listContainer}
                keyExtractor={(item) => item.documentId}
                renderItem={({ item }) => (
                    <BestSellerCard
                        product={item}
                        onPress={() => handleProductPress(item)}
                    />
                )}
            />
          
        </View>
    );
};

const styles = StyleSheet.create({
    sectionContainer: {
        marginBottom: 40,
    },
    loaderContainer: {
        height: 300,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContainer: {
        paddingLeft: 20,
        marginTop: 14,
    },
    cardContainer: {
        width: 150,
        marginRight: 14,
    },
    imageContainer: {
        width: '100%',
        height: 180,
        marginBottom: 8,
        backgroundColor: theme.COLORS.lightBlue2,
        borderRadius: 8,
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
        ...theme.FONTS.Fizibox_400Regular,
        fontSize: 14,
        color: theme.COLORS.gray1,
        lineHeight: 14 * 1.5,
    },
    price: {
        ...theme.FONTS.Fizibox_600SemiBold,
        fontSize: 14,
        color: theme.COLORS.black,
    },
});

export default BestSeller;