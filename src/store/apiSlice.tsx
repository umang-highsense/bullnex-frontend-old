import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios, { AxiosResponse } from "axios";
import { API } from "../components/api/serverApi";

// Define the API method types
type ApiMethod = "GET" | "POST" | "PUT" | "DELETE";

interface ApiState<T = any> {
  data: T | null;
  loading: boolean;
  error: string | null;
  lastFetched: number | null;
}

const initialState: ApiState = {
  data: null,
  loading: false,
  error: null,
  lastFetched: null,
};

// Helper function to create unique action types
const createApiActionType = (endpoint: string) =>
  `api/${endpoint.replace(/\//g, "_")}`;

// Generic async thunk for API calls
// In your apiSlice.ts file
export const createApiThunk = <T = any, D = any>(
  endpoint: string | ((data: D) => string),
  method: ApiMethod = "GET",
  defaultData?: D,
  customHeaders?: Record<string, string>,
  skipQueryParams: boolean = false // 👈 New parameter to control query params
) => {
  return createAsyncThunk<T, D | undefined>(
    createApiActionType(
      typeof endpoint === "string" ? endpoint : "dynamic_endpoint"
    ),
    async (data = defaultData, { rejectWithValue }) => {
      try {
        const token = localStorage.getItem("jwt");
        const sessionkey = localStorage.getItem("sessionkey");
        const isFormData = data instanceof FormData;

        // Resolve dynamic endpoint first
        let url =
          API.BaseUrl +
          (typeof endpoint === "function" ? endpoint(data as D) : endpoint);

        // Only add query params if:
        // 1. It's GET/DELETE request
        // 2. Data is provided and is a plain object
        // 3. We're not explicitly skipping query params
        if (
          !skipQueryParams &&
          (method === "GET" || method === "DELETE") &&
          data &&
          typeof data === "object" &&
          !(data instanceof FormData)
        ) {
          const params = new URLSearchParams();
          Object.entries(data).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
              params.append(key, String(value));
            }
          });
          url += `?${params.toString()}`;
        }

        const response: AxiosResponse<T> = await axios({
          method,
          url,
          data: method === "POST" || method === "PUT" ? data : undefined,
          headers: {
            ...(isFormData ? {} : { "Content-Type": "application/json" }),
            Authorization: `Bearer ${token || ""}`,
            ...(sessionkey ? { "X-session-Key": sessionkey } : {}),
            ...customHeaders,
          },
        });

        return response.data;
      } catch (error: any) {
        if (axios.isAxiosError(error)) {
          if (error.response?.status === 401) {
            localStorage.removeItem("jwt");
            localStorage.removeItem("sessionkey");
            if (typeof window !== "undefined") {
              window.location.href = "/loginIn";
            }
          }

          return rejectWithValue(
            error.response?.data?.message || error.message
          );
        }
        return rejectWithValue("An unknown error occurred");
      }
    }
  );
};

const apiSlice = createSlice({
  name: "api",
  initialState,
  reducers: {
    resetApiState: () => initialState,
    clearApiError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      (action) =>
        action.type.startsWith("api/") && action.type.endsWith("/pending"),
      (state) => {
        state.loading = true;
        state.error = null;
      }
    );
    builder.addMatcher(
      (action) =>
        action.type.startsWith("api/") && action.type.endsWith("/fulfilled"),
      (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.data = action.payload;
        state.lastFetched = Date.now();
      }
    );
    builder.addMatcher(
      (action) =>
        action.type.startsWith("api/") && action.type.endsWith("/rejected"),
      (state, action: PayloadAction<string>) => {
        state.loading = false;
        state.error = action.payload;
      }
    );
  },
});

export const { resetApiState, clearApiError } = apiSlice.actions;
export default apiSlice.reducer;
