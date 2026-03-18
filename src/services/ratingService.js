// src/services/productService.js
import apiClient from './apiClient';

// --- QUERIES ---
const GET_RATING = `
    query getRating($productId: ID!){
       total: reviews_connection(filters:  {
         Product:  {
            documentId:  {
               eq: $productId

            }
         }
      }) {
        pageInfo {
          total
        }
      }
      rate5: reviews_connection(filters:  {
         Product:  {
            documentId:  {
               eq: $productId

            }
         }
         Rating:  {
            eq: 5
         }
      }) {
        pageInfo {
          total
        }
      }
      rate4: reviews_connection(filters:  {
         Product:  {
            documentId:  {
               eq: $productId
            }
         }
         Rating:  {
            eq: 4
         }
      }) {
        pageInfo {
          total
        }
      }
     rate3: reviews_connection(filters:  {
         Product:  {
            documentId:  {
               eq: $productId
            }
         }
         Rating:  {
            eq: 3
         }
      }) {
        pageInfo {
          total
        }
      }
     rate2: reviews_connection(filters:  {
         Product:  {
            documentId:  {
               eq: $productId
            }
         }
         Rating:  {
            eq: 2
         }
      }) {
        pageInfo {
          total
        }
      }
     rate1: reviews_connection(filters:  {
         Product:  {
            documentId:  {
               eq: $productId
            }
         }
         Rating:  {
            eq: 1
         }
      }) {
        pageInfo {
          total
        }
      }
    }
`;

export const getRating = async (productId) => {
    if (!productId) {
        console.error("getRating called without a productId.");
        return null;
    }
    const data = await executeQuery(GET_RATING, { productId });
    if (!data) return null;
    const counts = {
        5: data.rate5?.pageInfo?.total || 0,
        4: data.rate4?.pageInfo?.total || 0,
        3: data.rate3?.pageInfo?.total || 0,
        2: data.rate2?.pageInfo?.total || 0,
        1: data.rate1?.pageInfo?.total || 0,
        total: data.total?.pageInfo?.total || 0
    };


    return counts;
}

const executeQuery = async (query, variables = {}) => {
    try {
        const response = await apiClient.post('', { query, variables });
        return response.data.data;
    } catch (error) {
        console.error(`Error executing query ${query.substring(0, 20)}...:`, error);
        return null;
    }
};