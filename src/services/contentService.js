// src/services/contentService.js
import apiClient from './apiClient';

const GET_HOME_CAROUSEL_QUERY = `
  query GetHomeCarousel {
    carousels(filters: {
      isActive: { eq: true }
      Place: { eqi: "HomeCarousel" }
    }) {
      Title
      Description
      ImagePath
    }
  }
`;

export const getHomeCarouselSlides = async () => {
    try {
        const response = await apiClient.post('', {
            query: GET_HOME_CAROUSEL_QUERY,
        });
        // The data is directly in the carousels array
        return response.data.data.carousels;
    } catch (error) {
        console.error('Error fetching home carousel slides:', error);
        return []; // Return empty array on error
    }
};

const GET_HOME_BANNERS_QUERY = `
  query GetHomeBanners {
    carousels(filters: {
      isActive: { eq: true }
      Place: { eqi: "HomeBanner" }
    }) {
      Title
      Description
      ImagePath
      Target
    }
  }
`;

export const getHomeBanners = async () => {
    try {
        const response = await apiClient.post('', {
            query: GET_HOME_BANNERS_QUERY,
        });
        return response.data.data.carousels;
    } catch (error) {
        console.error('Error fetching home banners:', error);
        return [];
    }
};