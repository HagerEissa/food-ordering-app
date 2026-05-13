import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

// GET ALL PRODUCTS (or filtered list)
export const fetchProducts = createAsyncThunk(
  "product/fetchProducts",
  async (query = {}, thunkAPI) => {
    try {
      const params = new URLSearchParams(query).toString();

      const res = await api.get(`/products/list?${params}`);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Error fetching products",
      );
    }
  },
);
// ADD PRODUCT
export const addProduct = createAsyncThunk(
  "products/addProduct",

  async (productData, thunkAPI) => {
    try {
      const formData = new FormData();

      Object.keys(productData).forEach((key) => {
        formData.append(key, productData[key]);
      });

      const res = await api.post("/products", formData);

      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed",
      );
    }
  },
);

// UPDATE PRODUCT
export const updateProduct = createAsyncThunk(
  "products/updateProduct",

  async ({ id, productData }, thunkAPI) => {
    try {
      const formData = new FormData();

      Object.keys(productData).forEach((key) => {
        formData.append(key, productData[key]);
      });

      const res = await api.put(
        `/products/${id}`,
        formData,
      );

      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed",
      );
    }
  },
);

// DELETE PRODUCT
export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",

  async (id, thunkAPI) => {
    try {
      await api.delete(`/products/${id}`);

      return id;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed",
      );
    }
  },
);
const productSlice = createSlice({
  name: "product",
  initialState: {
    products: [],
    loading: false,
    error: null,
  },

  reducers: {
    clearProducts: (state) => {
      state.products = [];
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.products.unshift(action.payload);
      })

      .addCase(updateProduct.fulfilled, (state, action) => {
        state.products = state.products.map((product) =>
          product._id === action.payload._id
            ? action.payload
            : product,
        );
      })

      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products = state.products.filter(
          (product) => product._id !== action.payload,
        );
      });
  },
});

export const { clearProducts } = productSlice.actions;
export default productSlice.reducer;
