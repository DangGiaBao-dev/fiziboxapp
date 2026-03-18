import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, StyleSheet, ActivityIndicator } from "react-native";
import React, { useState, useEffect } from "react";
import { useRoute } from "@react-navigation/native";

import { theme } from "../constants";
import { components } from "../components";
import { svg } from "../svg";
import { getReviewPaginationByProductId } from "../services/reviewService";
import { getRating } from "../services/ratingService";
import { getColorFromName, getFirstConsonantOfLastWord } from "../utils/reviewUtils";

const PAGE_SIZE = 5;



const FilterChip = ({ onPress, isActive, label, count, icon }) => {
    const activeBg = theme.COLORS.black;
    const inactiveBg = theme.COLORS.lightBlue1;
    const activeText = theme.COLORS.white;
    const inactiveText = theme.COLORS.black;

    return (
        <TouchableOpacity
            style={[
                styles.filterChip,
                { backgroundColor: isActive ? activeBg : inactiveBg },
            ]}
            onPress={onPress}
        >
            {icon}
            <Text style={[
                styles.filterChipText,
                { color: isActive ? activeText : inactiveText, marginLeft: icon ? 4 : 0 }
            ]}>
                {label}
            </Text>
            <Text style={[
                styles.filterChipText,
                { color: isActive ? activeText : inactiveText, marginLeft: 4 }
            ]}>
                ({count})
            </Text>
        </TouchableOpacity>
    );
};

const Reviews = () => {
    const route = useRoute();
    const { productId } = route.params || {};
    const [reviewsData, setReviewsData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedRating, setSelectedRating] = useState(null);
    const [page, setPage] = useState(1);
    const [pageCount, setPageCount] = useState(1);
    const [total, setTotal] = useState(0);
    const [ratingCounts, setRatingCounts] = useState({ total: 0, 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 });

    useEffect(() => {
        const fetchCounts = async () => {
            const counts = await getRating(productId);
            if (counts) setRatingCounts(counts);
        };
        if (productId) fetchCounts();
    }, [productId]);

    useEffect(() => {
        const fetchReviews = async () => {
            setLoading(true);
            try {
                const res = await getReviewPaginationByProductId(
                    productId,
                    selectedRating,
                    page,
                    PAGE_SIZE
                );
                setReviewsData(res?.nodes || []);
                setPageCount(res?.pageInfo?.pageCount || 1);
                setTotal(res?.pageInfo?.total || 0);
            } catch (error) {
                setReviewsData([]);
                setPageCount(1);
                setTotal(0);
            } finally {
                setLoading(false);
            }
        };
        if (productId) fetchReviews();
    }, [productId, selectedRating, page]);

    const filteredReviews = reviewsData;

    const renderHeader = () => {
        return <components.Header title="Reviews" goBack={true} />;
    };

    const renderFilter = () => (
        <View style={styles.filterContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <FilterChip
                    label="All"
                    count={ratingCounts.total}
                    isActive={selectedRating === null}
                    onPress={() => {
                        setSelectedRating(null);
                        setPage(1);
                    }}
                />
                {[5, 4, 3, 2, 1].map((rating) => (
                    <FilterChip
                        key={rating}
                        label={rating.toString()}
                        count={ratingCounts[rating]}
                        isActive={selectedRating === rating}
                        onPress={() => {
                            setSelectedRating(rating);
                            setPage(1);
                        }}  
                        icon={<svg.RatingSvg rating={rating} />}
                    />
                ))}
            </ScrollView>
        </View>
    );

    const renderPagination = () => (
        <View style={styles.paginationContainer}>
            <TouchableOpacity
                style={[styles.pageButton, page === 1 && styles.pageButtonDisabled]}
                onPress={() => setPage((prev) => Math.max(prev - 1, 1))}
                disabled={page === 1}
            >
                <Text style={styles.pageButtonText}>Previous</Text>
            </TouchableOpacity>
            <Text style={styles.pageInfoText}>
                Page {page} / {pageCount}
            </Text>
            <TouchableOpacity
                style={[styles.pageButton, page === pageCount && styles.pageButtonDisabled]}
                onPress={() => setPage((prev) => Math.min(prev + 1, pageCount))}
                disabled={page === pageCount}
            >
                <Text style={styles.pageButtonText}>Next</Text>
            </TouchableOpacity>
        </View>
    );

    const renderContent = () => {
        if (loading) {
            return (
                <View style={styles.emptyContainer}>
                    <ActivityIndicator size="large" color={theme.COLORS.primary} />
                </View>
            );
        }
        return (
            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                showsVerticalScrollIndicator={false}
            >
                {filteredReviews.length > 0 ? (
                    filteredReviews.map((item, index) => {
                        const name = item.Customer?.Name || "Anonymous";
                        const avatar = item.Customer?.Avatar;
                        const firstConsonant = getFirstConsonantOfLastWord(name);
                        const bgColor = getColorFromName(name);

                        return (
                            <View
                                key={item.documentId || index}
                                style={[
                                    styles.reviewItem,
                                    { borderBottomWidth: index === filteredReviews.length - 1 ? 0 : 1 }
                                ]}
                            >
                                {avatar ? (
                                    <components.ImageItem
                                        item={{ image: avatar }}
                                        containerStyle={styles.avatarContainer}
                                        imageStyle={{ borderRadius: 25 }}
                                    />
                                ) : (
                                    <View style={[
                                        styles.avatarContainer,
                                        {
                                            backgroundColor: bgColor,
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            borderRadius: 25
                                        }
                                    ]}>
                                        <Text style={{
                                            color: '#fff',
                                            fontSize: 22,
                                            fontWeight: 'bold'
                                        }}>
                                            {firstConsonant}
                                        </Text>
                                    </View>
                                )}
                                <View style={{ flex: 1 }}>
                                    <View style={styles.reviewHeader}>
                                        <Text style={styles.reviewAuthor}>
                                            {name}
                                        </Text>
                                        <svg.RatingSvg rating={item.Rating} />
                                    </View>
                                    <Text style={styles.reviewDate}>
                                        {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ""}
                                    </Text>
                                    <Text style={styles.reviewComment}>
                                        {item.Comment}
                                    </Text>
                                </View>
                            </View>
                        );
                    })
                ) : (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No reviews found for this rating.</Text>
                    </View>
                )}
            </ScrollView>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            {renderHeader()}
            {renderFilter()}
            {renderContent()}
            {renderPagination()}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.COLORS.white,
    },
    filterContainer: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: theme.COLORS.lightBlue1,
    },
    filterChip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 50,
        marginRight: 8,
    },
    filterChipText: {
        ...theme.FONTS.Fizibox_600SemiBold,
        fontSize: 14,
    },
    reviewItem: {
        width: "100%",
        paddingVertical: 20,
        borderColor: theme.COLORS.lightBlue1,
        paddingHorizontal: 20,
        flexDirection: "row",
    },
    avatarContainer: {
        width: 50,
        height: 50,
        marginRight: 14,
    },
    reviewHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    reviewAuthor: {
        ...theme.FONTS.H5,
        color: theme.COLORS.black,
        marginBottom: 6,
    },
    reviewDate: {
        ...theme.FONTS.Fizibox_400Regular,
        fontSize: 10,
        color: theme.COLORS.gray1,
        marginBottom: 10,
    },
    reviewComment: {
        ...theme.FONTS.Fizibox_400Regular,
        fontSize: 14,
        lineHeight: 14 * 1.5,
        color: theme.COLORS.gray1,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    emptyText: {
        ...theme.FONTS.H4,
        color: theme.COLORS.gray1,
        textAlign: 'center',
    },
    paginationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        backgroundColor: theme.COLORS.white,
    },
    pageButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: theme.COLORS.lightBlue1,
        borderRadius: 20,
        marginHorizontal: 8,
    },
    pageButtonDisabled: {
        backgroundColor: theme.COLORS.gray1,
    },
    pageButtonText: {
        ...theme.FONTS.Fizibox_600SemiBold,
        color: theme.COLORS.black,
        fontSize: 14,
    },
    pageInfoText: {
        ...theme.FONTS.Fizibox_600SemiBold,
        fontSize: 14,
        color: theme.COLORS.black,
    },
});

export default Reviews;