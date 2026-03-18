import { View, Text, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";

import { components } from "../components";
import { theme } from "../constants";
import { svg } from "../svg";
import { registerUser } from "../services/authService";

const SignUp = () => {
    const navigation = useNavigation();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSignUp = async () => {
        // Input validation
        if (!name || !email || !password || !confirmPassword) {
            Alert.alert("Lỗi", "Vui lòng nhập đầy đủ thông tin.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            Alert.alert("Lỗi", "Email không hợp lệ.");
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert("Lỗi", "Mật khẩu và xác nhận mật khẩu không khớp.");
            return;
        }

        setLoading(true);

        try {
            const result = await registerUser({ username: name, email, password });

            if (result?.user) {
                Alert.alert("Successful", "Registration successful! Vui lòng đăng nhập để tiếp tục.");
                navigation.navigate("SignIn");
            } else {
                Alert.alert("Đăng ký thất bại", "Email đã tồn tại hoặc thông tin không hợp lệ.");
            }
        } catch (error) {
            console.error("Lỗi đăng ký:", error);
            Alert.alert("Lỗi hệ thống", "Có lỗi xảy ra. Vui lòng thử lại sau.");
        } finally {
            setLoading(false);
        }
    };

    const renderHeader = () => {
        return <components.Header title="Đăng ký" goBack={true} />;
    };

    const renderContent = () => {
        return (
            <KeyboardAwareScrollView
                contentContainerStyle={{
                    paddingHorizontal: 20,
                    paddingVertical: theme.SIZES.height * 0.06,
                    flexGrow: 1,
                }}
                enableOnAndroid={true}
                showsVerticalScrollIndicator={false}
            >
                <components.Line containerStyle={{ marginBottom: 14 }} />
                <Text
                    style={{
                        textAlign: "center",
                        ...theme.FONTS.H1,
                        marginBottom: 30,
                        textTransform: "capitalize",
                        color: theme.COLORS.black,
                    }}
                >
                    Đăng ký
                </Text>
                <components.InputField
                    title="Họ và tên"
                    placeholder="Kristin Watson"
                    containerStyle={{ marginBottom: 20 }}
                    value={name}
                    onChangeText={setName}
                    check={!!name}
                />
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
                    title="Mật khẩu"
                    placeholder="••••••••"
                    containerStyle={{ marginBottom: 20 }}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    eyeOffSvg={true}
                    onEyePress={() => setShowPassword(!showPassword)}
                />
                <components.InputField
                    title="Xác nhận mật khẩu"
                    placeholder="••••••••"
                    containerStyle={{ marginBottom: 20 }}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry={!showConfirmPassword}
                    eyeOffSvg={true}
                    onEyePress={() => setShowConfirmPassword(!showConfirmPassword)}
                />
                <components.Button
                    title="Đăng ký"
                    containerStyle={{ marginBottom: 20 }}
                    onPress={handleSignUp}
                    disabled={loading}
                    loading={loading}
                />
                <View
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        marginBottom: 40,
                    }}
                >
                    <Text
                        style={{
                            ...theme.FONTS.Fizibox_400Regular,
                            fontSize: 16,
                            color: theme.COLORS.gray1,
                            marginRight: 3,
                        }}
                    >
                        Đã có tài khoản?
                    </Text>
                    <TouchableOpacity onPress={() => navigation.navigate("SignIn")}>
                        <Text
                            style={{
                                ...theme.FONTS.Fizibox_400Regular,
                                fontSize: 16,
                                color: theme.COLORS.black,
                            }}
                        >
                            Đăng nhập.
                        </Text>
                    </TouchableOpacity>
                </View>
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                >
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
        );
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.COLORS.white }}>
            {renderHeader()}
            {renderContent()}
        </SafeAreaView>
    );
};

export default SignUp;