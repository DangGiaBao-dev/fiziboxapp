// src/services/productService.js
import apiClient from './apiClient';

// --- QUERIES ---

const GET_FEATURED_PRODUCTS_QUERY = `
  query GetFeatureProducts {
    featureProducts(filters: { isActive: { eq: true } }, sort:["Index:ASC"]) {
      Product {
        documentId
        Code
        Name
        Images {
            URL
            documentId }
        Prices(filters: { isActive: { eq: true } }) { Value }
        Ratings { Value, Quantity }
        Sales(filters: { isActive: { eq: true } }) { Price }
      }
    }
  }
`;

const GET_BEST_SELLERS_QUERY = `
  query GetBestSellerProducts {
    bestSellers(filters: { isActive: { eq: true } }, sort: ["Index:ASC"]) {
      Product {
        documentId
        Code
        Name
        Images {
            URL
            documentId }
        Prices(filters: { isActive: { eq: true } }) { Value }
        Ratings { Value, Quantity }
        Sales(filters: { isActive: { eq: true } }) { Price }
      }
    }
  }
`;

// Note: Your original query was for 'productSales', I've renamed the function to match
// but the query name remains 'ProductSales' as you provided.
const GET_SALE_PRODUCTS_QUERY = `
query ProductSales {
  productSales(filters: { isActive: { eq: true } }, sort: ["Index:ASC"]) {
    Product {
      documentId
      Code
      Name
      Images {
            URL
            documentId }
      Prices(filters: { isActive: { eq: true } }) {
        Value
      }
      Ratings {
        Value
        Quantity
      }
      Sales(filters: { isActive: { eq: true } }) {
        Price
      }
    }
    Price # This is the specific sale price from the SaleProduct model
  }
}
`;

const GET_PRODUCTS_BY_CATEGORY_QUERY = `
  query GetProductsByCategory($categoryId: ID!) {
    products(
      filters: {
        isActive: { eq: true }
        Categories: { documentId: { eq: $categoryId } }
      }
      sort: ["Name:ASC"]
    ) {
      documentId
       Code
      Name
      Images {
            URL
            documentId }
      Prices(filters: { isActive: { eq: true } }) { Value }
      Ratings { Value, Quantity }
      Sales(filters: { isActive: { eq: true } }) { Price }
    }
  }
`;

const GET_PRODUCT_BY_ID_QUERY = `
 query Product($productId: ID!) {
  product(documentId: $productId) {
    documentId # It's good practice to fetch the ID itself
    Brand {
      Name
    }
    Categories {
      Name
    }
     Code
    Name
    Description
    Prices(filters: { isActive: { eq: true } }) {
      Value
    }
    Sales(
      filters: {
        isActive: { eq: true }
      }
    ) {
      Price
    }
   Images {
          URL
          documentId }

    Ratings {
      Value
      Quantity
    }
    Clothings {
      Color {
        Name
        Thumb
      }
      Size {
        Name
      }
    }

  }
}
`;



/**
 * Fetches a single product and all its related data by its ID.
 * @param {string} productId - The documentId of the product to fetch.
 * @returns {Promise<object|null>} A promise that resolves to the product object or null.
 */
export const getProductById = async (productId) => {
    if (!productId) {
        console.error("getProductById called without a productId.");
        return null;
    }
    const data = await executeQuery(GET_PRODUCT_BY_ID_QUERY, { productId });
    // THE CORRECTION: The data is directly on the 'product' property.
    return data ? data.product : null;
};


const executeQuery = async (query, variables = {}) => {
    try {
        const response = await apiClient.post('', { query, variables });
        return response.data.data;
    } catch (error) {
        console.error(`Error executing query ${query.substring(0, 20)}...:`, error);
        return null;
    }
};

export const getFeaturedProducts = async () => {
    const data = await executeQuery(GET_FEATURED_PRODUCTS_QUERY);
    return data ? data.featureProducts.map(fp => fp.Product) : [];
};

export const getBestSellers = async () => {
    const data = await executeQuery(GET_BEST_SELLERS_QUERY);
    return data ? data.bestSellers.map(bs => bs.Product) : [];
};

export const getSaleProducts = async () => {
    const data = await executeQuery(GET_SALE_PRODUCTS_QUERY);
    if (!data || !data.saleProducts) return [];

    // The sale price is on the parent object, so we need to merge it in.
    return data.saleProducts.map(sp => ({
        ...sp.Product,
        // Manually add a 'Sales' array to match the structure of other product objects
        // so our getActivePrice function works consistently.
        Sales: [{ Price: sp.Price }]
    }));
};

export const getProductsByCategory = async (categoryId) => {
    if (!categoryId) return [];
    const data = await executeQuery(GET_PRODUCTS_BY_CATEGORY_QUERY, { categoryId });
    return data ? data.products : [];
};