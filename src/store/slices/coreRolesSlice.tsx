import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { EndPoint, ServerAPI } from "../../components/api/serverApi";
import { createApiThunk } from "../apiSlice";

interface CoreRolesState {
  data: any;
  loading: boolean;
  error: string | null;
}

const initialState: CoreRolesState = {
  data: null,
  loading: false,
  error: null,
};

export const fetchCoreRoles = createApiThunk(
  EndPoint.coreRoles,
  ServerAPI.APIMethod.GET,
  false
);

const coreRolesSlice = createSlice({
  name: "coreRoles",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCoreRoles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCoreRoles.fulfilled, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchCoreRoles.rejected, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default coreRolesSlice.reducer;