import apiClient from './apiClient';

// --- MUTATIONS ---
const UPDATE_CUSTOMER = `
  mutation UpdateCustomer($documentId: ID!, $data: CustomerInput!) {
    updateCustomer(documentId: $documentId, data: $data) {
      documentId
      Address
    }
  }
`;

// --- QUERIES ---
const GET_CUSTOMER = `
  query getCustomer($email: String) {
    customers(filters: { Email: { eq: $email } }) {
      Name
      documentId
      Address
      PhoneNumber
      SocialLink
      Email
    }
  }
`;

// updateCustomer
export const updateCustomer = async ({ documentId, data }) => {
    if (!documentId || !data) {
        throw new Error('Invalid input: documentId and data are required.');
    }

    try {
        const response = await executeMutation(UPDATE_CUSTOMER, { documentId, data });
        if (!response?.updateCustomer) {
            throw new Error('Failed to update customer: No data returned.');
        }
        return response.updateCustomer;
    } catch (error) {
        console.error('Error updating customer:', error.message);
        throw error;
    }
};

// getCustomer
export const getCustomer = async (email) => {
    if (!email) {
        throw new Error('Invalid input: Email is required.');
    }

    try {
        const response = await executeQuery(GET_CUSTOMER, { email });
        if (response?.customers?.length > 0) {
            return response.customers[0];
        }
        console.warn(`No customer found with email: ${email}`);
        return null;
    } catch (error) {
        console.error('Error fetching customer:', error.message);
        throw error;
    }
};

// --- Generic GraphQL executors ---
const executeMutation = async (mutation, variables = {}) => {
    try {
        const response = await apiClient.post('', { query: mutation, variables });
        if (response.data.errors) {
            throw new Error(`GraphQL Errors: ${JSON.stringify(response.data.errors)}`);
        }
        return response.data.data;
    } catch (error) {
        console.error(`Error executing mutation: ${error.message}`);
        throw error;
    }
};

const executeQuery = async (query, variables = {}) => {
    try {
        const response = await apiClient.post('', { query, variables });
        if (response.data.errors) {
            throw new Error(`GraphQL Errors: ${JSON.stringify(response.data.errors)}`);
        }
        return response.data.data;
    } catch (error) {
        console.error(`Error executing query: ${error.message}`);
        throw error;
    }
};