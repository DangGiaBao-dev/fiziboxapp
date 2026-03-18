import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    SafeAreaView,
    StyleSheet,
    ActivityIndicator,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

// --- Local Imports ---
import { components } from "../components";
import { theme } from "../constants";
import { svg } from "../svg";
import { getFeaturedProducts, getBestSellers, getSaleProducts, getProductsByCategory } from "../services/productService"; // Assuming you create these
import ProductCard from '../components/product/ProductCard'; // Import the new component

// Main Shop Screen Component
const Shop = () => {
    const navigation = useNavigation();
    const route = useRoute();

    // 1. Get parameters safely from the route
    const { title = "Shop", filterKey, categoryId } = route.params || {};

    // 2. Initialize state
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // 3. Fetch data based on the filterKey when the component mounts
    useEffect(() => {
        const fetchDataForScreen = async () => {
            setIsLoading(true);
            let fetchedData = [];

            console.log(`Fetching data for filterKey: ${filterKey}`); // For debugging

            if (filterKey === "featured") {
                fetchedData = await getFeaturedProducts();
            } else if (filterKey === "bestsellers") {
                fetchedData = await getBestSellers();
            } else if (filterKey === "sale") {
                fetchedData = await getSaleProducts();
            } else if (filterKey === "category" && categoryId) {
                // You will need to create this service function
                fetchedData = await getProductsByCategory(categoryId);
            }
            // TODO: Add a default case to fetch all products if no filterKey is provided

            setProducts(fetchedData);
            setIsLoading(false);
        };

        fetchDataForScreen();
    }, [filterKey]); // Re-run the effect if the filterKey changes

    const handleProductPress = (product) => {
        navigation.navigate("Product", {
            productId: product.documentId,
        });
    };

    const renderHeader = () => (
        <components.Header title={title} goBack={true} bag={true} />
    );

    const renderFilterAndSort = () => (
        <View style={styles.filterBar}>
            <TouchableOpacity
                style={styles.filterButton}
                onPress={() => navigation.navigate("Filter")}
            >
                <svg.SettingsSvg />
                <Text style={styles.filterText}>Filter</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.filterButton}>
                <svg.SortingSvg />
                <Text style={styles.filterText}>Sort</Text>
            </TouchableOpacity>
        </View>
    );

    // Show a loading spinner while data is being fetched
    if (isLoading) {
        return (
            <SafeAreaView style={styles.container}>
                {renderHeader()}
                <View style={styles.loaderContainer}>
                    <ActivityIndicator size="large" color={theme.COLORS.black} />
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            {renderHeader()}
            {renderFilterAndSort()}
            <FlatList
                data={products}
                numColumns={2}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
                keyExtractor={(item) => item.documentId}
                renderItem={({ item }) => (
                    <ProductCard
                        product={item}
                        onPress={() => handleProductPress(item)}
                    />
                )}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No products found.</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.COLORS.white,
    },
    loaderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    filterBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: theme.COLORS.lightBlue1,
    },
    filterButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    filterText: {
        ...theme.FONTS.Fizibox_600SemiBold,
        marginLeft: 8,
        fontSize: 14,
    },
    listContainer: {
        paddingHorizontal: 12, // Provides padding for the left and right of the grid
        paddingTop: 20,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 50,
    },
    emptyText: {
        ...theme.FONTS.H5,
        color: theme.COLORS.gray1,
    },
});

export default Shop;