import React, { useEffect,useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { svg } from "../../svg";
import { getReviewPaginationByProductIdLimit5 } from "../../services/reviewService";
import { useNavigation, useRoute } from '@react-navigation/native';
/**
 * Reviews component
 * Displays a list of user reviews.
 */
const Reviews = ({productId }) => {
    const navigation = useNavigation();
    const [reviews, setReviews] = useState({});

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const data = await getReviewPaginationByProductIdLimit5(productId);
                setReviews(data);
            } catch (error) {
                console.error("Error fetching reviews:", error);
            }
                
        }
        fetchReviews();
    }, [reviews]);
    return (
        <View style={styles.reviewsSection}>
            <View style={styles.reviewsHeader}>
                <Text style={styles.sectionTitle}>Reviews ({reviews.pageInfo?.total})</Text>
                <TouchableOpacity onPress={() => navigation.navigate("Reviews", { productId })}>
                    <svg.ViewAllSvg />
                </TouchableOpacity>
            </View>
            {reviews?.nodes?.map((review) => (
                <View key={review.documentId} style={styles.reviewItem}>
                    <View style={{ flex: 1 }}>
                        <View style={styles.reviewItemHeader}>
                            <Text style={styles.reviewAuthor}>{review.Customer?.Name || "Anonymous"}</Text>
                            <svg.RatingSvg rating={review.Rating} />
                        </View>
                        <Text style={styles.reviewDate}>{new Date(review.createdAt).toLocaleDateString()}</Text>
                        <Text style={styles.reviewComment}>{review.Comment}</Text>
                    </View>
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    reviewsSection: { paddingBottom: 40 },
    reviewsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 10 },
    sectionTitle: { fontSize: 18, fontWeight: '600', color: "#000", marginTop: 15, marginBottom: 14 },
    reviewItem: { width: "100%", paddingVertical: 20, borderColor: "#E3F0FF", borderBottomWidth: 1, paddingHorizontal: 20, flexDirection: "row" },
    reviewItemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    reviewAuthor: { fontSize: 16, fontWeight: '600' },
    reviewDate: { fontSize: 10, color: "#A0A0A0", marginBottom: 10 },
    reviewComment: { fontSize: 14, color: "#A0A0A0", lineHeight: 21 },
});

export default Reviews;