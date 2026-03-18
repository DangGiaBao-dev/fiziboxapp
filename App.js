import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import store from './src/store/store';
import StackNavigator from './src/navigation/StackNavigator';
import FlashMessage from "react-native-flash-message";

// This is your root component
const App = () => {
    // You can load fonts here if needed
    return (
        <Provider store={store}>
            <NavigationContainer>
                <StackNavigator />
                <FlashMessage position="top" />
            </NavigationContainer>
        </Provider>
    );
};

export default App;