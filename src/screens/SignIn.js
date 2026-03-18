import { View, Text, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";

import { components } from "../components";
import { theme } from "../constants";
import { svg } from "../svg";
import { siginUser } from "../services/authService";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { saveToken } from '../utils/tokenManager'; // Import the save function

const SignIn = () => {
    const navigation = useNavigation();
    const [rememberMe, setRememberMe] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false); 

    const handleSignIn = async () => {
        if (!email || !password) {
            Alert.alert("Error", "Please enter email and password.");
            return;
        }

        try {
            const result = await siginUser({ identifier: email, password });

            if (result?.jwt) {

                // Save JWT + email
                await AsyncStorage.setItem('jwt', result.jwt);
                await AsyncStorage.setItem('email', email);

                // ----> SAVE THE TOKEN <----
                await saveToken(result.jwt);
                // ------------------------

                //const keys = await AsyncStorage.getAllKeys();
                //if (keys.length === 0) {
                //    console.log('AsyncStorage null, no data.');
                //    return;
                //}
                //else {
                //    console.log('AsyncStorage has data with the following keys:', keys);
                //}
                navigation.navigate("MainLayout");
            } else {
                Alert.alert("Sign in failed", "Invalid email or password.");
            }
        } catch (error) {
            console.error(" Sign in error:", error);
            Alert.alert("System error", "Something went wrong. Please try again later.");
        }
    };



    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.COLORS.white }}>
            <components.Header title="Sign in" goBack={true} />

            <KeyboardAwareScrollView
                contentContainerStyle={{
                    paddingHorizontal: 20,
                    paddingVertical: theme.SIZES.height * 0.05,
                    flexGrow: 1,
                }}
                enableOnAndroid
                showsVerticalScrollIndicator={false}
            >
                <components.Line containerStyle={{ marginBottom: 14 }} />

                <Text
                    style={{
                        textAlign: "center",
                        ...theme.FONTS.H1,
                        marginBottom: 14,
                        textTransform: "capitalize",
                        color: theme.COLORS.black,
                    }}
                >
                    Welcome Back!
                </Text>

                <Text
                    style={{
                        textAlign: "center",
                        marginBottom: 30,
                        lineHeight: 16 * 1.7,
                        color: theme.COLORS.gray1,
                        ...theme.FONTS.Fizibox_400Regular,
                        fontSize: 16,
                    }}
                >
                    Sign in to continue
                </Text>

                <components.InputField
                    title="Email"
                    placeholder="kristinwatson@mail.com"
                    containerStyle={{ marginBottom: 20 }}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    check={!!email}
                />

                <components.InputField
                    title="Password"
                    placeholder="••••••••"
                    containerStyle={{ marginBottom: 20 }}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    eyeOffSvg={true}
                    onEyePress={() => setShowPassword(!showPassword)}
                 
                />

                <View
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 30,
                    }}
                >
                    <TouchableOpacity
                        style={{ flexDirection: "row", alignItems: "center" }}
                        onPress={() => setRememberMe(!rememberMe)}
                    >
                        <View
                            style={{
                                width: 18,
                                height: 18,
                                borderRadius: 5,
                                borderWidth: 2,
                                borderColor: theme.COLORS.lightBlue1,
                                marginRight: 12,
                                justifyContent: "center",
                                alignItems: "center",
                            }}
                        >
                            {rememberMe && (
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
                                fontSize: 16,
                                lineHeight: 16 * 1.7,
                                color: theme.COLORS.gray1,
                            }}
                        >
                            Remember me
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => navigation.navigate("ForgotPassword")}>
                        <Text
                            style={{
                                ...theme.FONTS.Fizibox_400Regular,
                                fontSize: 16,
                                lineHeight: 16 * 1.7,
                                color: theme.COLORS.black,
                            }}
                        >
                            Forgot password?
                        </Text>
                    </TouchableOpacity>
                </View>

                <components.Button
                    title="Sign in"
                    containerStyle={{ marginBottom: 20 }}
                    onPress={handleSignIn}
                />

                <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 40 }}>
                    <Text
                        style={{
                            fontFamily: "Fizibox_400Regular",
                            fontSize: 16,
                            color: theme.COLORS.gray1,
                            marginRight: 3,
                        }}
                    >
                        Don’t have an account?
                    </Text>
                    <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
                        <Text
                            style={{
                                ...theme.FONTS.Fizibox_400Regular,
                                fontSize: 16,
                                color: theme.COLORS.black,
                            }}
                        >
                            Sign up.
                        </Text>
                    </TouchableOpacity>
                </View>

                <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
                    <TouchableOpacity style={{ marginHorizontal: 7 }} onPress={() => { }}>
                        <svg.FacebookSvg />
                    </TouchableOpacity>
                    <TouchableOpacity style={{ marginHorizontal: 7 }} onPress={() => { }}>
                        <svg.TwitterSvg />
                    </TouchableOpacity>
                    <TouchableOpacity style={{ marginHorizontal: 7 }} onPress={() => { }}>
                        <svg.GoogleSvg />
                    </TouchableOpacity>
                </View>
            </KeyboardAwareScrollView>
        </SafeAreaView>
    );
};

export default SignIn;
