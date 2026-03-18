import { Text, Image, View, TouchableOpacity, Modal, Alert } from "react-native";
import React, { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { theme } from "../constants";
import { components } from "../components";
import { updateCustomer, getCustomer } from "../services/customerService";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getToken } from "../utils/tokenManager";

const CheckoutShippingDetails = () => {
    const [addresses, setAddresses] = useState([]);
    const [selectedAddress, setSelectedAddress] = useState(null);
    const [currentLocation, setCurrentLocation] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [newName, setNewName] = useState("");
    const [newAddress, setNewAddress] = useState("");
    const [newPhone, setNewPhone] = useState("");
    const [newType, setNewType] = useState("");
    const [documentId, setDocumentId] = useState(null);

    // Get user data from AsyncStorage
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const email = await AsyncStorage.getItem("email");

                if (!email) {
                    console.error("No email found in AsyncStorage");
                    return;
                }

                const customer = await getCustomer(email);

                if (customer) {
                    setDocumentId(customer.documentId);
                    setAddresses(customer.Address);
                } else {
                    console.warn("No customer data found for email:", email);
                }
            } catch (error) {
                console.error("Error fetching customer data:", error.message);
            }
        };

        fetchUser();
    }, []);

    const handleAddAddress = async () => {
        if (!newName || !newAddress || !newPhone || !newType) {
            Alert.alert("Missing information", "Please enter Name, Address, Phone and type.");
            return;
        }

        const newItem = {
            Name: newName,
            PhoneNumber: newPhone,
            Address: newAddress,
            Type: newType,
        };

        try {
            const updatedCustomer = await updateCustomer({
                documentId,
                data: {
                    Address: [...addresses, newItem],
                },
            });

            if (updatedCustomer) {
                setAddresses(updatedCustomer.Address || []);
                setSelectedAddress(updatedCustomer.Address?.length - 1);

                try {
                    const user = await AsyncStorage.getItem("user");
                    if (user) {
                        const parsedUser = JSON.parse(user);
                        parsedUser.Address = updatedCustomer.Address || [];
                        await AsyncStorage.setItem("user", JSON.stringify(parsedUser));
                    }
                } catch (storageError) {
                    console.error("Error updating AsyncStorage:", storageError);
                }

                Alert.alert("Success", "New address has been added.");
            }

            setShowForm(false);
            setNewName("");
            setNewAddress("");
            setNewPhone("");
            setNewType("");
        } catch (error) {
            console.error("Error adding address:", error);
            Alert.alert("Error", `Failed to add address: ${error.message}`);
        }
    };

    const handleDeleteAddress = async (index) => {
        Alert.alert(
            "Confirm Delete",
            "Are you sure you want to delete this address?",
            [
                {
                    text: "Cancel",
                    style: "cancel",
                },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            const updatedAddresses = addresses.filter((_, i) => i !== index);
                            const updatedCustomer = await updateCustomer({
                                documentId,
                                data: {
                                    Address: updatedAddresses,
                                },
                            });

                            if (updatedCustomer) {
                                setAddresses(updatedCustomer.Address || []);
                                if (selectedAddress === index) {
                                    setSelectedAddress(null);
                                } else if (selectedAddress > index) {
                                    setSelectedAddress(selectedAddress - 1);
                                }

                                try {
                                    const user = await AsyncStorage.getItem("user");
                                    if (user) {
                                        const parsedUser = JSON.parse(user);
                                        parsedUser.Address = updatedCustomer.Address || [];
                                        await AsyncStorage.setItem("user", JSON.stringify(parsedUser));
                                    }
                                } catch (storageError) {
                                    console.error("Error updating AsyncStorage:", storageError);
                                }

                                Alert.alert("Success", "Address has been deleted.");
                            }
                        } catch (error) {
                            console.error("Error deleting address:", error);
                            Alert.alert("Error", `Failed to delete address: ${error.message}`);
                        }
                    },
                },
            ]
        );
    };

    const renderHeader = () => {
        return <components.Header title="Shipping details" goBack={true} />;
    };

    const renderMap = () => {
        return (
            <View
                style={{
                    width: "100%",
                    height: theme.SIZES.height * 0.45,
                    borderBottomWidth: 1,
                    borderBottomColor: theme.COLORS.lightBlue1,
                }}
            >
                <Image
                    source={{
                        uri: "https://dl.dropbox.com/s/p49ft4wwznrfiob/02.jpg?dl=0",
                    }}
                    style={{
                        height: "100%",
                        width: "100%",
                        borderBottomWidth: 1,
                    }}
                />
            </View>
        );
    };

    const renderContent = () => {
        return (
            <KeyboardAwareScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                enableOnAndroid={true}
                showsVerticalScrollIndicator={false}
            >
                {addresses.map((item, index) => (
                    <View
                        key={index}
                        style={{
                            width: "100%",
                            paddingVertical: 10,
                            paddingHorizontal: 20,
                            borderBottomWidth: 1,
                            borderBottomColor: theme.COLORS.lightBlue1,
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}
                    >
                        <TouchableOpacity
                            style={{ flex: 1 }}
                            onPress={() => setSelectedAddress(index)}
                        >
                            <View style={{ marginTop: 10 }}>
                                {/* Name + | + Phone */}
                                <View style={{ flexDirection: "row", alignItems: "center" }}>
                                    <Text
                                        style={{
                                            ...theme.FONTS.H5,
                                            color: theme.COLORS.black,
                                            fontWeight: "bold",
                                        }}
                                        numberOfLines={1}
                                    >
                                        {item.Name}
                                    </Text>
                                    <Text
                                        style={{
                                            ...theme.FONTS.H5,
                                            color: theme.COLORS.black,
                                            fontWeight: "bold",
                                            marginHorizontal: 6,
                                        }}
                                    >
                                        |
                                    </Text>
                                    <Text
                                        style={{
                                            ...theme.FONTS.H5,
                                            color: theme.COLORS.black,
                                            fontWeight: "bold",
                                        }}
                                    >
                                        {item.PhoneNumber}
                                    </Text>
                                </View>

                                {/* Address */}
                                <Text
                                    style={{
                                        ...theme.FONTS.Fizibox_400Regular,
                                        fontSize: 14,
                                        lineHeight: 14 * 1.5,
                                        color: theme.COLORS.gray1,
                                        marginTop: 2,
                                    }}
                                    numberOfLines={1}
                                >
                                    {item.Address}
                                </Text>
                            </View>
                        </TouchableOpacity>

                        {/* Delete Button */}
                        <TouchableOpacity
                            onPress={() => handleDeleteAddress(index)}
                            style={{
                                padding: 8,
                            }}
                        >
                            <Text
                                style={{
                                    ...theme.FONTS.H5,
                                    color: theme.COLORS.red1,
                                    fontWeight: "bold",
                                }}
                            >
                                Delete
                            </Text>
                        </TouchableOpacity>

                        {/* Radio button */}
                        <View
                            style={{
                                width: 20,
                                height: 20,
                                borderRadius: 20 / 2,
                                borderWidth: 2,
                                borderColor: theme.COLORS.lightBlue1,
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            {selectedAddress === index && (
                                <View
                                    style={{
                                        width: 10,
                                        height: 10,
                                        backgroundColor: theme.COLORS.accent,
                                        borderRadius: 10 / 2,
                                    }}
                                />
                            )}
                        </View>
                    </View>
                ))}

                {/* Add New Address */}
                <View style={{ alignItems: "flex-end" }}>
                    <TouchableOpacity
                        style={{
                            paddingVertical: 15,
                            paddingHorizontal: 20,
                            marginTop: 20,
                        }}
                        onPress={() => setShowForm(true)}
                    >
                        <Text
                            style={{
                                ...theme.FONTS.H5,
                                color: theme.COLORS.accent,
                                fontWeight: "bold",
                            }}
                        >
                            + Add New Address
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Use current location */}
                <TouchableOpacity
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        marginHorizontal: 20,
                        marginTop: 10,
                        marginBottom: 20,
                    }}
                    onPress={() => setCurrentLocation(!currentLocation)}
                >
                    <View
                        style={{
                            width: 18,
                            height: 18,
                            borderRadius: 5,
                            borderWidth: 2,
                            borderColor: theme.COLORS.lightBlue1,
                            marginRight: 10,
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        {currentLocation && (
                            <View
                                style={{
                                    width: 10,
                                    height: 10,
                                    backgroundColor: theme.COLORS.lightBlue1,
                                    borderRadius: 2,
                                }}
                            />
                        )}
                    </View>
                    <Text
                        style={{
                            ...theme.FONTS.Fizibox_400Regular,
                            fontSize: 14,
                            lineHeight: 14 * 1.5,
                            color: theme.COLORS.gray1,
                        }}
                    >
                        Use current location
                    </Text>
                </TouchableOpacity>
            </KeyboardAwareScrollView>
        );
    };

    const renderModal = () => {
        return (
            <Modal visible={showForm} animationType="slide" transparent={true}>
                <View
                    style={{
                        flex: 1,
                        backgroundColor: "rgba(0,0,0,0.5)",
                        justifyContent: "center",
                        alignItems: "center",
                        padding: 20,
                    }}
                >
                    <View
                        style={{
                            width: "100%",
                            backgroundColor: theme.COLORS.white,
                            borderRadius: 15,
                            padding: 20,
                        }}
                    >
                        <Text
                            style={{
                                ...theme.FONTS.H4,
                                color: theme.COLORS.black,
                                marginBottom: 30,
                            }}
                        >
                            Add New Address
                        </Text>

                        <View style={{ marginBottom: 15 }}>
                            <components.InputField
                                title="Name"
                                placeholder="Enter name"
                                value={newName}
                                onChangeText={setNewName}
                            />
                        </View>

                        <View style={{ marginBottom: 15 }}>
                            <components.InputField
                                title="Address"
                                placeholder="Enter address"
                                value={newAddress}
                                onChangeText={setNewAddress}
                            />
                        </View>

                        <View style={{ marginBottom: 15 }}>
                            <components.InputField
                                title="Phone number"
                                placeholder="Enter phone number"
                                value={newPhone}
                                onChangeText={setNewPhone}
                            />
                        </View>

                        <View style={{ marginBottom: 20 }}>
                            <components.InputField
                                title="Type address"
                                placeholder="Enter type (Home, Work, Other...)"
                                value={newType}
                                onChangeText={setNewType}
                            />
                        </View>

                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                marginTop: 5,
                            }}
                        >
                            <TouchableOpacity
                                style={{
                                    flex: 1,
                                    padding: 12,
                                    marginRight: 10,
                                    backgroundColor: theme.COLORS.gray1,
                                    borderRadius: 10,
                                    alignItems: "center",
                                }}
                                onPress={() => setShowForm(false)}
                            >
                                <Text style={{ color: theme.COLORS.white }}>Cancel</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={{
                                    flex: 1,
                                    padding: 12,
                                    marginLeft: 10,
                                    backgroundColor: theme.COLORS.accent,
                                    borderRadius: 10,
                                    alignItems: "center",
                                }}
                                onPress={handleAddAddress}
                            >
                                <Text style={{ color: theme.COLORS.white }}>Save</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        );
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.COLORS.white }}>
            {renderHeader()}
            {renderMap()}
            {renderContent()}
            {renderModal()}
        </SafeAreaView>
    );
};

export default CheckoutShippingDetails;