//features/product/productSlice
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { fetchAllProducts } from "./ProductApi"



const initialState = {
    products:[],
    status:'idle',
    totalItems:0
}

export const fetchAllProductsAsync = createAsyncThunk(
    'product/fetchProduct',
    async() => {
        const res = await fetchAllProducts();
        return res.products
    }
);

export const productSlice = createSlice({
    name:'product',
    initialState,
    reducers:{

    },
    extraReducers:(builder) => {
        builder.
        addCase(fetchAllProductsAsync.pending, (state) => {
            state.status = 'loading';
        })
        .addCase(fetchAllProductsAsync.fulfilled, (state, action) => {
            state.status = 'idle';
            state.products = action.payload
        })
    }
})


export const selectAllProducts = (state) => state.product.products

export default productSlice.reducer;