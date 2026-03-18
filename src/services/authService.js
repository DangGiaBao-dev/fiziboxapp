// src/services/authService.js (or add to productService.js if preferred)
import apiClient from './apiClient';

// --- MUTATIONS ---

const SIGN_IN = `
mutation Signin($input: UsersPermissionsLoginInput!) {
  login(input: $input) {
    jwt
    user {
      confirmed
      documentId
      email
      role {
        description
        id
        name
      }
    }
  }
}
`;

export const SIGN_UP = `
    mutation Register($input: UsersPermissionsRegisterInput!) {
      register(input: $input) {
      user {
        documentId
        email
        role {
          description
          name
        }
        confirmed
      }
      }
    }
`;

// Function to handle login mutation
export const siginUser = async (loginInput) => {
    if (!loginInput || !loginInput.identifier || !loginInput.password) {
        console.error("loginUser called without valid input (identifier and password required).");
        return null;
    }

    const variables = {
        input: {
            identifier: loginInput.identifier,
            password: loginInput.password,
        },
    };

    try {
        const response = await executeMutation(SIGN_IN, variables);
        return response ? response.login : null;
    } catch (error) {
        console.error("Error executing login mutation:", error);
        return null;
    }
};
export const registerUser = async (registerInput) => {
    if (!registerInput || !registerInput.email || !registerInput.password) {
        console.error("registerUser called without valid input (email and password required).");
        return null;
    }
    const variables = {
        input: {
            username: registerInput.username,
            email: registerInput.email,
            password: registerInput.password,
        },
    };
    try {
        const response = await executeMutation(SIGN_UP, variables);
        return response ? response.register : null;
    } catch (error) {
        console.error("Error executing register mutation:", error);
        return null;
    }
};


// Generic mutation execution function (similar to executeQuery but for mutations)
const executeMutation = async (mutation, variables = {}) => {
    try {
        const response = await apiClient.post('', { query: mutation, variables });
        return response.data.data;
    } catch (error) {
        console.error(`Error executing mutation ${mutation.substring(0, 20)}...:`, error);
        return null;
    }
};