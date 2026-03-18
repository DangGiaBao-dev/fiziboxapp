import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getFeaturedProducts } from '../../services/productService';
import { components } from '..';
import ProductCard from '../product/ProductCard'; // Import the new component
import { theme } from "../../constants";

const FeaturedProducts = () => {
    const navigation = useNavigation();
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            const data = await getFeaturedProducts();
            setFeaturedProducts(data);
            setIsLoading(false);
        };
        fetchData();
    }, []);

    const handleViewAllPress = () => {
        navigation.navigate("Shop", { title: "Featured Products", filterKey: "featured" });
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
                title="Featured Products"
                onPress={handleViewAllPress}
            />
            <FlatList
                data={featuredProducts}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.listContainer}
                keyExtractor={(item) => item.documentId}
                renderItem={({ item }) => (
                    <ProductCard product={item} cardStyle={styles.featuredCard} />
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    sectionContainer: { marginBottom: 40 },
    listContainer: { paddingLeft: 20 },
    featuredCard: { width: 150 }, // Custom style for this list
    loaderContainer: {
        height: 300,
        justifyContent: 'center',
        alignItems: 'center',
    },
    
});

export default FeaturedProducts;