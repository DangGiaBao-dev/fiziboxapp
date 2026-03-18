import React, { useState, useEffect } from 'react';
import { View, Image, TouchableOpacity, StyleSheet, ActivityIndicator, ScrollView, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getHomeBanners } from '../../services/contentService';
import { theme } from "../../constants";

const { width } = Dimensions.get('window');

const HomeBannerCarousel = () => {
    const navigation = useNavigation();
    const [banners, setBanners] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            const data = await getHomeBanners();
            setBanners(data);
            setIsLoading(false);
        };
        fetchData();
    }, []);

    const handleBannerPress = (banner) => {
        if (!banner || !banner.Target) return;

        const [type, id] = banner.Target.split('/');
        if (!type || !id) {
            console.warn("Invalid banner target format:", banner.Target);
            return;
        }

        if (type.toLowerCase() === 'product') {
            navigation.navigate('Product', { productId: id });
        } else if (type.toLowerCase() === 'category') {
            navigation.navigate('Shop', {
                title: banner.Title || 'Category',
                filterKey: 'category',
                categoryId: id
            });
        }
    };

    const updateCurrentSlideIndex = (e) => {
        const contentOffsetX = e.nativeEvent.contentOffset.x;
        const currentIndex = Math.round(contentOffsetX / width);
        setCurrentSlideIndex(currentIndex);
    };

    if (isLoading) {
        return (
            <View style={[styles.imageWrapper, styles.loaderContainer]}>
                <ActivityIndicator size="large" color={theme.COLORS.gray1} />
            </View>
        );
    }

    if (banners.length === 0) {
        return null; // Don't render anything if no banners are found
    }

    return (
        <View style={styles.container}>
            <ScrollView
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onMomentumScrollEnd={updateCurrentSlideIndex}
                style={styles.scrollView}
            >
                {banners.map((banner, index) => (
                    <TouchableOpacity
                        key={index}
                        activeOpacity={0.8}
                        onPress={() => handleBannerPress(banner)}
                    >
                        <View style={styles.imageWrapper}>
                            <Image
                                style={styles.image}
                                source={{ uri: banner.ImagePath }}
                            />
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {/* Indicator Dots */}
            {banners.length > 1 && (
                <View style={styles.indicatorContainer}>
                    {banners.map((_, index) => (
                        <View
                            key={index}
                            style={[
                                styles.dot,
                                currentSlideIndex === index && styles.dotActive,
                            ]}
                        />
                    ))}
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 40,
    },
    scrollView: {
        width: '100%', // The scroll view takes up the full width of its container
    },
    imageWrapper: {
        width: width, // Each slide takes up the full screen width
        height: 150,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme.COLORS.lightBlue2,
    },
    loaderContainer: {
        width: 'auto',
        marginHorizontal: 20,
        borderRadius: 8,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    indicatorContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 15,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: theme.COLORS.lightGray,
        marginHorizontal: 4,
    },
    dotActive: {
        backgroundColor: theme.COLORS.black,
    },
});

export default HomeBannerCarousel;