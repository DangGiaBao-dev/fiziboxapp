import React from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import { addToCart } from "../store/cartSlice";
import { removeFromWishlist } from "../store/wishlistSlice";
import { useSelector, useDispatch } from "react-redux";
import { showMessage } from "react-native-flash-message";
import { useNavigation } from "@react-navigation/native";
import { setScreen } from "../store/tabSlice";

import { components } from "../components";
import { theme } from "../constants";
import { svg } from "../svg";

const Wishlist = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
    
    const list = useSelector((state) => state.wishlist.list);
    const cart = useSelector(state => state.cart.list);

    // --- Derived State (calculating values based on Redux state) ---
    // Check if any variant of this specific product is in the cart

  const renderHeader = () => {
    return (
      <components.Header
        title="Wishlist"
        goBack={list.length > 0 ? false : true}
        bag={true}
        burgerMenu={list.length > 0 ? true : false}
      />
    );
    };
    
    const handleAddToCartPress = (productId) => {
        // A click on a product card could do one of two things:
        // 1. Add a default variant to the cart directly (complex).
        // 2. Navigate to the Product Detail Page to force variant selection (safer UX).

        // We will implement the safer UX pattern.
        showMessage({
            message: "Please select a size and color to add this item.",
            type: "info",
            icon: "info"
        });
        navigation.navigate("Product", { productId});
    };

  const renderWishlistIsEmpty = () => {
    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingVertical: theme.SIZES.height * 0.05,
        }}
      >
        <View
          style={{
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <svg.ShoppingBagSvg />
        </View>
        <components.Line containerStyle={{ marginBottom: 14 }} />
        <Text
          style={{
            textAlign: "center",
            ...theme.FONTS.H2,
            color: theme.COLORS.black,
            paddingHorizontal: 60,
            marginBottom: 14,
          }}
        >
          Your wishlist is empty!
        </Text>
        <Text
          style={{
            textAlign: "center",
            ...theme.FONTS.Fizibox_400Regular,
            fontSize: 16,
            color: theme.COLORS.gray1,
            lineHeight: 16 * 1.7,
            marginBottom: 30,
          }}
        >
          Looks like you haven't added{"\n"}anything to your wishlist.
        </Text>
        <components.Button
          title="add to wishlist"
          onPress={() =>
            navigation.navigate("MainLayout", dispatch(setScreen("Home")))
          }
        />
      </ScrollView>
    );
    };
   

  const removeFromWishlistHandler = (item) => {
    return Alert.alert(
      "Alert!",
      "Are you sure you want to delete from wishlist ?",
      [
        {
          text: "Cancel",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel",
        },
        {
          text: "OK",
          onPress: () => dispatch(removeFromWishlist(item)),
        },
      ]
    );
    };
    

    const renderContent = () => {
        return (
            <ScrollView showsVerticalScrollIndicator={false}>
                {list.map((item, index, array) => {
                    const isInCart = cart.some(cartItem => cartItem.productId === item.productId);

                    return (
                        <TouchableOpacity
                            key={item.id}
                            activeOpacity={0.85}
                            onPress={() => navigation.navigate("Product", { productId: item.productId })}
                        >
                            <View
                                style={{
                                    borderBottomWidth: array.length - 1 === index ? 0 : 1,
                                    borderColor: theme.COLORS.lightBlue1,
                                }}
                            >
                                <View
                                    style={{
                                        flexDirection: "row",
                                        paddingVertical: 20,
                                        paddingHorizontal: 20,
                                    }}
                                >
                                    <components.ImageItem
                                        item={item}
                                        containerStyle={{ width: 100, height: 100, marginRight: 14 }}
                                    >
                                        {item.is_sale === true && <components.Sale />}
                                    </components.ImageItem>
                                    <View style={{ flex: 1 }}>
                                        <Text
                                            style={{
                                                ...theme.FONTS.Fizibox_400Regular,
                                                fontSize: 14,
                                                color: theme.COLORS.gray1,
                                                lineHeight: 14 * 1.7,
                                                marginBottom: 2,
                                            }}
                                        >
                                            {item.name}
                                        </Text>
                                        <View style={styles.priceContainer}>
                                            {item.originalPrice ? (
                                                <Text style={styles.oldPrice}>
                                                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.originalPrice)}
                                                </Text>
                                            ) : null}
                                            <Text style={item.originalPrice ? styles.price : styles.priceNoSale}>
                                                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.finalPrice)}
                                            </Text>
                                        </View>
                                        <View style={styles.ratingContainer}>
                                            <svg.RatingSvg rating={item.averageRating} />
                                            <Text style={styles.ratingText}>({item.totalRatings})</Text>
                                        </View>
                                    </View>
                                    <View style={{ justifyContent: "space-between"  }}>
                                        <TouchableOpacity
                                            onPress={() => removeFromWishlistHandler(item)}
                                        >
                                            <svg.WishlistLikeSvg />
                                        </TouchableOpacity>
                                        <TouchableOpacity
                                            onPress={() => {
                                                handleAddToCartPress(item.productId);
                                            }}
                                        >
                                            <svg.ItemBagSvg size={33 } />

                                         
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>
        );
    };
  return (
    <View style={{ flex: 1 }}>
      {renderHeader()}
      {list.length === 0 ? renderWishlistIsEmpty() : renderContent()}
    </View>
  );
};
const styles = {
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 9,
  },
  oldPrice: {
    ...theme.FONTS.Fizibox_400Regular,
    fontSize: 14,
    color: theme.COLORS.gray1,
    textDecorationLine: "line-through",
    marginRight: 8,
  },
  price: {
    ...theme.FONTS.Fizibox_700Bold,
    fontSize: 16,
    color:theme.COLORS.red1 ,
    },
    priceNoSale: {
        ...theme.FONTS.Fizibox_700Bold,
        fontSize: 16,
        color: theme.COLORS.gray1,
    },
    ratingText: {
        ...theme.FONTS.Fizibox_400Regular,
        fontSize: 12,
        color: theme.COLORS.gray1,
        marginLeft: 4,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
};

export default Wishlist;
