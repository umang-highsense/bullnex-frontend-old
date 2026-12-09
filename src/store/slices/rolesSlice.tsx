import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createApiThunk } from "../apiSlice";
import { EndPoint, ServerAPI } from "../../components/api/serverApi";

interface RolesState {
  data: any;
  loading: boolean;
  error: string | null;
  createLoading: boolean;
  createError: string | null;
  deleteLoading: boolean;
  deleteError: string | null;
}

const initialState: RolesState = {
  data: null,
  loading: false,
  error: null,
  createLoading: false,
  createError: null,
  deleteLoading: false,
  deleteError: null,
};

export const fetchRoles = createApiThunk(
  EndPoint.role,
  ServerAPI.APIMethod.GET,
  false
);

export const createRole = createApiThunk<{
  roleName: string;
  parentId: number | null;
}>(EndPoint.createRole, ServerAPI.APIMethod.POST, {
  roleName: "",
  parentId: null,
});

export const deleteRole = createApiThunk<number>(
  (roleId) => `${EndPoint.role}/${roleId}`,
  ServerAPI.APIMethod.DELETE,
  false
);

const rolesSlice = createSlice({
  name: "roles",
  initialState,
  reducers: {
    resetCreateState: (state) => {
      state.createLoading = false;
      state.createError = null;
    },
    resetDeleteState: (state) => {
      state.deleteLoading = false;
      state.deleteError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Roles reducers
      .addCase(fetchRoles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRoles.fulfilled, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchRoles.rejected, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create Role reducers
      .addCase(createRole.pending, (state) => {
        state.createLoading = true;
        state.createError = null;
      })
      .addCase(createRole.fulfilled, (state) => {
        state.createLoading = false;
      })
      .addCase(createRole.rejected, (state, action: PayloadAction<any>) => {
        state.createLoading = false;
        state.createError = action.payload;
      })

      // Delete Role reducers
      .addCase(deleteRole.pending, (state) => {
        state.deleteLoading = true;
        state.deleteError = null;
      })
      .addCase(deleteRole.fulfilled, (state, action) => {
        state.deleteLoading = false;
        if (state.data?.data?.data) {
          state.data.data.data = state.data.data.data.filter(
            (role: any) => role.id !== action.meta.arg
          );
        }
      })

      .addCase(deleteRole.rejected, (state, action: PayloadAction<any>) => {
        state.deleteLoading = false;
        state.deleteError = action.payload;
      });
  },
});

export const { resetCreateState, resetDeleteState } = rolesSlice.actions;
export default rolesSlice.reducer;
