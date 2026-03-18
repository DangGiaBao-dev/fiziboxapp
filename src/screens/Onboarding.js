import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import React, { useState, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";

import { theme } from "../constants"; // Keep theme for styles
import { components } from "../components";
import { getOnboardingData } from "../services/onboardingService"; // Import our new service

const Onboarding = () => {
    const navigation = useNavigation();

    // State for our dynamic data and loading status
    const [onboardingData, setOnboardingData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

    // useEffect hook to fetch data when the component mounts
    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true); // Start loading
            const data = await getOnboardingData();

            // The API returns "\\n" as a string, we need to replace it with a real newline character
            const formattedData = data.map(item => ({
                ...item,
                // Match the field names your BgImageItem component expects ('title', 'description', 'image')
                title: item.Title.replace(/\\n/g, '\n'),
                description: item.Description,
                image: item.Image
            }));

            setOnboardingData(formattedData);
            setIsLoading(false); // Stop loading
        };

        fetchData();
    }, []); // The empty array [] means this effect runs only once

    function updateCurrentSlideIndex(e) {
        const contentOffsetX = e.nativeEvent.contentOffset.x;
        const currentIndex = Math.round(contentOffsetX / theme.SIZES.width);
        setCurrentSlideIndex(currentIndex);
    }

    // Show a loading indicator while fetching data
    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color={theme.COLORS.black} />
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: theme.COLORS.white }}>
            <ScrollView
                horizontal={true}
                pagingEnabled={true}
                showsHorizontalScrollIndicator={false}
                onMomentumScrollEnd={updateCurrentSlideIndex}
                bounces={false}
            >
                {onboardingData.map((item, index) => {
                    return (
                        <components.BgImageItem
                            key={item.Index || index} // Use a unique key from your data
                            item={item}
                            containerStyle={{
                                height: theme.SIZES.height,
                                width: theme.SIZES.width,
                            }}
                            imageStyle={{ justifyContent: "flex-end" }}
                        >
                            <components.Line containerStyle={{ marginBottom: 4 }} />
                            <Text
                                style={{
                                    textAlign: "center",
                                    ...theme.FONTS.H1,
                                    color: theme.COLORS.black,
                                    marginBottom: 14,
                                }}
                            >
                                {item.title}
                            </Text>
                            <Text
                                style={{
                                    textAlign: "center",
                                    ...theme.FONTS.Fizibox_400Regular,
                                    fontSize: 16,
                                    lineHeight: 16 * 1.7,
                                    color: theme.COLORS.gray1,
                                    marginBottom: 34,
                                }}
                            >
                                {item.description}
                            </Text>
                            <components.Button
                                title="Get Started"
                                containerStyle={{
                                    marginBottom: 30,
                                    paddingHorizontal: theme.SIZES.width * 0.17,
                                }}
                                onPress={() => navigation.navigate("SignIn")}
                            />
                            <View
                                style={{
                                    alignItems: "center",
                                    justifyContent: "center",
                                    flexDirection: "row",
                                }}
                            >
                                {onboardingData.map((_, index) => {
                                    return (
                                        <View
                                            key={index}
                                            style={[
                                                {
                                                    width: 6,
                                                    height: 6,
                                                    marginHorizontal: 5,
                                                    borderRadius: 50,
                                                    borderWidth: 2,
                                                    borderColor: theme.COLORS.black,
                                                    backgroundColor: theme.COLORS.black,
                                                },
                                                currentSlideIndex == index && {
                                                    width: 22,
                                                    height: 8,
                                                    backgroundColor: theme.COLORS.transparent,
                                                },
                                            ]}
                                        />
                                    );
                                })}
                            </View>
                        </components.BgImageItem>
                    );
                })}
            </ScrollView>
        </View>
    );
};

export default Onboarding;