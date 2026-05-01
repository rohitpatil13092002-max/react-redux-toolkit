import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Api Call
 export const fetchProducts = createAsyncThunk("products", async () => {
  const responce = await axios.get("https://dummyjson.com/products");
  return responce.data.products;
});
const productSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    status:"idle",
    error: null,
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.fulfilled,(state,action)=>{
      state.status = "succeeded"
      state.items = action.payload;
    })
    
    .addCase(fetchProducts.pending, (state) => {
      state.loading = true;
    });

  },
});
 export default productSlice.reducer;

