import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AddToCart } from "./cartApi"


const initialState = {
    items:[],
    status:'idle'
}


export const AddToCartAysnc = createAsyncThunk(
    'cart/addtocart',
    async(item) => {
        const res = await AddToCart(item);
        return res.data;
    }
);

export const cartSlice = createSlice({
    name:'cart',
    initialState,
    reducers:{},
    extraReducers:(builder) => {
        builder
        .addCase(AddToCartAysnc.pending, (state) => {
            state.status = "loading"
        })
        .addCase(AddToCartAysnc.fulfilled, (state, action) => {
            state.status = 'idle';
            state.items.push(action.payload);
        })
    }
})

export const selectAllitems = (state => state.cart.items);

export default cartSlice.reducer;

