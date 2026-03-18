import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    list: [],
};

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState,
    reducers: {
        addToWishlist: (state, action) => {
            const exists = state.list.some(
                (item) => item.productId === action.payload.productId
            );
            if (!exists) {
                state.list = [...state.list, action.payload];
            }
        },
        removeFromWishlist: (state, action) => {
            state.list = state.list.filter(
                (item) => item.productId !== action.payload.productId
            );
        },
    },
});

export const { addToWishlist, removeFromWishlist } = wishlistSlice.actions;

export default wishlistSlice.reducer;