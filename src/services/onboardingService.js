import apiClient from './apiClient';

// Define the GraphQL query
const GET_BOARDINGS_QUERY = `
  query getBoardings {
    boardings(sort:"Index:ASC") { 
      Index
      Title
      Description
      Image
    }
  }
`;

// Create a function that uses the apiClient to fetch the data
export const getOnboardingData = async () => {
    try {
        const response = await apiClient.post('', {query: GET_BOARDINGS_QUERY,});
        // The data we need is nested inside the response
        return response.data.data.boardings;
    } catch (error) {
        // Log the error for debugging and return an empty array as a fallback
        console.error('Error fetching onboarding data:', error);
        return [];
    }
};