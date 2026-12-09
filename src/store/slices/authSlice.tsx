import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createApiThunk } from "../apiSlice";
import { EndPoint, ServerAPI } from "../../components/api/serverApi";

interface Permission {
  id: string;
  permition_name: string;
  permition_value: string;
  module_name: string;
}

type Permissions = Permission[] | null;

interface AuthState {
  isAuthenticated: boolean;
  role: string | null;
  userRole: string | null;
  accountname: string | null;
  token: string | null;
  sessionkey: string | null;
  loading: boolean;
  error: string | null;
  permissions: Permissions;
}

const initialState: AuthState = {
  isAuthenticated: false,
  role: null,
  userRole: null,
  accountname: null,
  token: null,
  sessionkey: null,
  loading: true,
  error: null,
  permissions: null,
};

interface LoginPayload {
  accountcode: string;
  password: string;
  platform: string;
}

interface LoginResponse {
  data: {
    userId: string;
    token: string;
    sessionkey: string;
    platform: string;
    accountname: string;
    role: string;
    permissions: Permissions;
  };
}

interface LogoutPayload {
  devicetype: string;
  sessionkey: string | null;
}

interface LogoutResponse {
  data: {
    message: string;
    success: boolean;
  };
}

export const loginUser = createApiThunk<LoginResponse, LoginPayload>(
  EndPoint.auth_login,
  ServerAPI.APIMethod.POST
);

export const logoutUser = createApiThunk<LogoutResponse, LogoutPayload>(
  EndPoint.auth_logout,
  ServerAPI.APIMethod.POST
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (_state) => {
      localStorage.removeItem("jwt");
      localStorage.removeItem("role");
      localStorage.removeItem("accountname");
      localStorage.removeItem("sessionkey");
      localStorage.removeItem("rememberMe");
      return {
        ...initialState,
        loading: false,
      };
    },
    clearAuthError: (state) => {
      state.error = null;
    },
    initializeAuth: (state) => {
      const token = localStorage.getItem("jwt");
      const role = localStorage.getItem("role");
      const accountname = localStorage.getItem("accountname");
      const sessionkey = localStorage.getItem("sessionkey");

      if (token && role && accountname) {
        state.isAuthenticated = true;
        state.token = token;
        state.role = role;
        state.userRole = role; // Set userRole same as role
        state.accountname = accountname;
        state.sessionkey = sessionkey;
      }
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        loginUser.fulfilled,
        (state, action: PayloadAction<LoginResponse>) => {
          const { data } = action.payload;
          state.loading = false;
          state.isAuthenticated = true;
          state.token = data.token;
          state.sessionkey = data.sessionkey;
          state.accountname = data.accountname;
          state.role = data.role;
          state.userRole = data.role; // Set userRole same as role
          // state.permissions = data.permissions || [];
          const storedPermissions = localStorage.getItem("permissions");
          state.permissions = storedPermissions
            ? JSON.parse(storedPermissions)
            : null;

          // Store in localStorage if needed
          localStorage.setItem("jwt", data.token);
          localStorage.setItem("role", data.role);
          localStorage.setItem(
            "permissions",
            JSON.stringify(data.permissions || [])
          );
          localStorage.setItem("accountname", data.accountname);
          localStorage.setItem("sessionkey", data.sessionkey);
        }
      )
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Login failed";
      })
      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, (_state) => {
        localStorage.removeItem("jwt");
        localStorage.removeItem("role");
        localStorage.removeItem("accountname");
        localStorage.removeItem("sessionkey");
        localStorage.removeItem("rememberMe");
        localStorage.removeItem("permissions");
        return {
          ...initialState,
          loading: false, // Explicitly set loading to false
        };
      })
      .addCase(logoutUser.rejected, (_state, action) => {
        localStorage.removeItem("jwt");
        localStorage.removeItem("role");
        localStorage.removeItem("accountname");
        localStorage.removeItem("sessionkey");
        localStorage.removeItem("rememberMe");
        localStorage.removeItem("permissions");
        return {
          ...initialState,
          loading: false, // Explicitly set loading to false
          error: action.error.message || "Logout failed",
        };
      });
  },
});

export const { logout, clearAuthError, initializeAuth } = authSlice.actions;
export default authSlice.reducer;
