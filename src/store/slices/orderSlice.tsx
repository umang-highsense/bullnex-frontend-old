import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createApiThunk } from "../apiSlice";
import { EndPoint, ServerAPI } from "../../components/api/serverApi";

interface OrderState {
  loading: boolean;
  error: string | null;
  success: boolean;
}

interface OrderPayload {
  user_id: number;
  symbol: string;
  quantity: number;
  order_type: "BUY" | "SELL";
  order_mode: "MARKET" | "LIMIT";
  limit_price?: number;
}

const initialState: OrderState = {
  loading: false,
  error: null,
  success: false,
};

export const addOrder = createApiThunk<OrderPayload>(
  EndPoint.add_order,
  ServerAPI.APIMethod.POST,
  {
    user_id: 0,
    symbol: "",
    quantity: 0,
    order_type: "BUY",
    order_mode: "MARKET",
  }
);

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    resetOrderState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Add Order reducers
      .addCase(addOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(addOrder.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(addOrder.rejected, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      });
  },
});

export const { resetOrderState } = orderSlice.actions;
export default orderSlice.reducer;