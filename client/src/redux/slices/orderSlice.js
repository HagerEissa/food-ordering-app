import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import api from "../../api/axios";

// CREATE ORDER
export const createOrder = createAsyncThunk(
  "orders/createOrder",

  async (orderData, thunkAPI) => {
    try {
      const res = await api.post("/orders", orderData);

      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to create order",
      );
    }
  },
);

// GET MY ORDERS
export const fetchMyOrders = createAsyncThunk(
  "orders/fetchMyOrders",

  async (_, thunkAPI) => {
    try {
      const res = await api.get("/orders/my-orders");

      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to fetch orders",
      );
    }
  },
);

// GET ALL ORDERS
export const fetchAllOrders = createAsyncThunk(
  "order/fetchAllOrders",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/orders");

      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed");
    }
  },
);

// UPDATE STATUS
export const updateOrderStatus = createAsyncThunk(
  "order/updateStatus",
  async ({ orderId, status }, thunkAPI) => {
    try {
      const res = await api.patch(`/orders/${orderId}/status`, { status });

      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed");
    }
  },
);

const orderSlice = createSlice({
  name: "orders",

  initialState: {
    orders: [],
    loading: false,
    error: null,
    success: false,
  },

  reducers: {
    resetOrderState: (state) => {
      state.success = false;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // CREATE ORDER
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
      })

      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;

        state.success = true;

        // state.orders.unshift(action.payload);
        state.orders = [action.payload, ...state.orders];
      })

      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })

      // GET MY ORDERS
      .addCase(fetchMyOrders.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchMyOrders.fulfilled, (state, action) => {
        state.loading = false;

        state.orders = action.payload;
      })

      .addCase(fetchMyOrders.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload;
      })
      .addCase(fetchAllOrders.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchAllOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })

      .addCase(fetchAllOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.orders = state.orders.map((order) =>
          order._id === action.payload._id ? action.payload : order,
        );
      });
  },
});

export const { resetOrderState } = orderSlice.actions;

export default orderSlice.reducer;
