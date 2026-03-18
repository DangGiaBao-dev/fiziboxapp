import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'user_jwt_token';

/**
 * Saves the JWT to secure storage.
 * @param {string} token - The JWT received after login.
 */
export const saveToken = async (token) => {
    try {
        await SecureStore.setItemAsync(TOKEN_KEY, token);
    } catch (error) {
        console.error('Failed to save the token to storage', error);
        throw error; 
    }
};

/**
 * Retrieves the JWT from secure storage.
 * @returns {Promise<string|null>} The JWT or null if it's not found.
 */
export const getToken = async () => {
    try {
        return await SecureStore.getItemAsync(TOKEN_KEY);
    } catch (error) {
        console.error('Failed to get the token from storage', error);
        return null;
    }
};

/**
 * Deletes the JWT from secure storage.
 */
export const deleteToken = async () => {
    try {
        await SecureStore.deleteItemAsync(TOKEN_KEY);
    } catch (error) {
        console.error('Failed to delete the token from storage', error);
        throw error; 
    }
};