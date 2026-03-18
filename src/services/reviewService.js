// src/services/productService.js
import apiClient from './apiClient';

// --- QUERIES ---

const GET_REVIEW_PAGINATION_BY_PRODUCT_ID = `
query getReview( $documentId: ID!,$rating:Int, $page: Int, $pageSize: Int) {
  reviews_connection(
    filters: {
      Product: {
        documentId: { eq: $documentId }
      }
      Rating:  {
         eq: $rating
      }
    },
    pagination: { page: $page, pageSize: $pageSize },
    sort: ["createdAt:desc"]
  ) {
    nodes {
      documentId
      Comment
      Customer {
        Name
      }
      Rating
      createdAt
    }
    pageInfo {
      page
      pageCount
      pageSize
      total
    }
  }
}
`;

const GET_REVIEWS_BY_PRODUCT_ID_LIMIT_5 = `
query reviewProduct($productId: ID!) {
  reviews_connection(
    filters: {
      Product: {
        documentId: {
          eq: $productId
        }
      }
    }
    sort: ["createdAt:desc"]
    pagination: {
      limit: 5
    }
  ) {
    nodes {
      Customer {
        Name
      }
      Comment
      createdAt
      Rating
      documentId
    }
    pageInfo {
      total
    }
  }
}
`

export const getReviewPaginationByProductIdLimit5 = async (productId) => {
        if (!productId) {
            console.error("getReviewPaginationByProductIdLimit5 called without a productId.");
            return null;
        }
        const data = await executeQuery(GET_REVIEWS_BY_PRODUCT_ID_LIMIT_5, { productId });
        return data ? data.reviews_connection : null;
}


export const getReviewPaginationByProductId = async (productId, rating, page, pageSize) => {
    if (!productId) {
        console.error("getReviewPaginationByProductId called without a productId.");
        return null;
    }
    const variables = {
        documentId: productId,
        rating: rating ?? undefined,
        page: page ?? 1,
        pageSize: pageSize ?? 10
    };
    const data = await executeQuery(GET_REVIEW_PAGINATION_BY_PRODUCT_ID, variables);
    return data ? data.reviews_connection : null;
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

