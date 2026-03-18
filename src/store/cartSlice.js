import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    loading: false,
    list: [],
    total: 0,
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const itemIndex = state.list.findIndex(
                (item) =>
                    item.productId === action.payload.productId &&
                    item.size === action.payload.size &&
                    item.color === action.payload.color
            );

            if (itemIndex !== -1) {
                state.list[itemIndex].quantity += 1;
            } else {
                state.list.push({ ...action.payload, quantity: 1 });
            }

            state.total = state.list.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
            );
        },

        removeFromCart: (state, action) => {
            const itemIndex = state.list.findIndex(
                (item) =>
                    item.productId === action.payload.productId &&
                    item.size === action.payload.size &&
                    item.color === action.payload.color
            );

            if (itemIndex !== -1) {
                if (state.list[itemIndex].quantity > 1) {
                    state.list[itemIndex].quantity -= 1;
                } else {
                    state.list.splice(itemIndex, 1);
                }
            }

            state.total = state.list.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
            );
        },
    },
});

export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
