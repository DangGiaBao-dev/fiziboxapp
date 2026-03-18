import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getBestSellers } from '../../services/productService';
import { components } from '..';
import ProductCard from '../product/ProductCard'; // Import the new component
import { theme } from "../../constants";

const BestSellers = () => {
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
        navigation.navigate("Shop", { title: "Best Sellers", filterKey: "bestsellers" });
    };

    if (isLoading) {
        return (
            <View style={styles.loaderContainer}>
                <ActivityIndicator size="large" color={theme.COLORS.black} />
            </View>
        );
    }

    if (bestSellers.length === 0) return null;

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
                    <ProductCard product={item} cardStyle={styles.bestSellerCard} />
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    sectionContainer: { marginBottom: 40 },
    listContainer: { paddingLeft: 20 },
    bestSellerCard: { width: 200 },
    loaderContainer: {
        height: 300,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardContainer: {
        width: 200,
        marginRight: 14,
    },
    imageContainer: {
        width: '100%',
        height: 250,
        marginBottom: 8,
        backgroundColor: theme.COLORS.lightBlue2,
        borderRadius: 8,
    },
});

export default BestSellers;