import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    FlatList,
    Image,
    ActivityIndicator,
    RefreshControl,
    Animated,
} from "react-native";
import React, { useState, useRef } from "react";
import { useNavigation } from "@react-navigation/native";
import { components } from "../components";
import HomeCarousel from '../components/home/HomeCarousel';
import HomeBanner from '../components/home/HomeBanner';
import BestSellers from '../components/home/BestSellers';
import FeaturedProducts from '../components/home/FeaturedProducts';

const HomeOne = () => {
    const navigation = useNavigation();

    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false);
        }, 1000);
    };

    const scrollOffsetY = useRef(new Animated.Value(0)).current;

    const renderHeader = () => {
        return <components.Header logo={true} burgerMenu={true} bag={true} />;
    };

    const renderContent = () => {
        return (
            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => onRefresh()}
                    />
                }
                stickyHeaderHiddenOnScroll={true}
            >
                <HomeCarousel /> 

                <BestSellers />

                <HomeBanner />

                <FeaturedProducts />
            </ScrollView>
        );
    };

    return (
        <View style={{ flex: 1 }}>
            {renderHeader()}
            {renderContent()}
        </View>
    );
};

export default HomeOne;
