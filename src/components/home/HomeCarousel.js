import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet, ActivityIndicator, Dimensions } from 'react-native';
import { getHomeCarouselSlides } from '../../services/contentService';
import { components } from '..';
import { theme } from "../../constants";

const { width } = Dimensions.get('window');

const HomeCarousel = () => {
    const [slides, setSlides] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            const data = await getHomeCarouselSlides();
            // Map the API data to what ImageItem component expects
            const formattedSlides = data.map(slide => ({
                image: slide.ImagePath,
                // We don't need title/description for this version, but you could keep them for later
            }));
            setSlides(formattedSlides);
            setIsLoading(false);
        };
        fetchData();
    }, []);

    const updateCurrentSlideIndex = (e) => {
        const contentOffsetX = e.nativeEvent.contentOffset.x;
        const currentIndex = Math.round(contentOffsetX / width);
        setCurrentSlideIndex(currentIndex);
    };

    // Show a loading placeholder while fetching
    if (isLoading) {
        return (
            <View style={[styles.carouselContainer, styles.loaderContainer]}>
                <ActivityIndicator size="large" color={theme.COLORS.gray1} />
            </View>
        );
    }

    // Don't render anything if there are no slides
    if (slides.length === 0) {
        return null;
    }

    // --- THIS IS THE RENDERED JSX, MODIFIED TO MATCH YOUR ORIGINAL ---
    return (
        <View style={styles.container}>
            <ScrollView
                horizontal={true}
                pagingEnabled={true}
                showsHorizontalScrollIndicator={false}
                onMomentumScrollEnd={updateCurrentSlideIndex}
            >
                {slides.map((item, index) => (
                    <components.ImageItem
                        item={item}
                        key={index}
                        containerStyle={{ width: width, height: 300 }}
                    />
                ))}
            </ScrollView>
            <View
                style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'row',
                }}
            >
                {slides.map((_, index) => (
                    <View
                        key={index}
                        style={{
                            width: currentSlideIndex === index ? 22 : 8,
                            height: 8,
                            marginHorizontal: 5,
                            borderRadius: 50, // This high value ensures a pill shape or circle
                            borderWidth: 2,
                            borderColor: theme.COLORS.black,
                            marginTop: 20,
                            marginBottom: 40,
                            backgroundColor:
                                currentSlideIndex === index
                                    ? theme.COLORS.white
                                    : theme.COLORS.black,
                        }}
                    />
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    // We only need a few styles now as most are inline
    container: {
        // This container can be empty if you have no outer styling needs
    },
    carouselContainer: {
        width: width,
        height: 300,
    },
    loaderContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme.COLORS.lightBlue2,
        marginBottom: 40, // Match the margin from the original design
    },
});

export default HomeCarousel;