import axios from 'axios';
import { getToken } from '../utils/tokenManager'; // <-- Import the getToken function

// Define the base URL for your GraphQL endpoint
const API_BASE_URL = 'http://api.fizibox.com:8183/graphql';

// Create an Axios instance with default configuration
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// This interceptor will run before each request is sent
apiClient.interceptors.request.use(
    async (config) => {
        // Retrieve the token from secure storage
        const token = await getToken();

        // If the token exists, add it to the Authorization header
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        // Return the modified config to Axios
        return config;
    },
    (error) => {
        // Handle request errors
        return Promise.reject(error);
    }
);

export default apiClient;