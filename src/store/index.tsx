import { configureStore } from '@reduxjs/toolkit';
import apiReducer from './apiSlice';
import marketReducer from './marketSlice';
import authReducer from './slices/authSlice';
import rolesReducer from './slices/rolesSlice';
import coreRolesReducer from './slices/coreRolesSlice';
import orderReducer from './slices/orderSlice';
import cashEntryReducer from './slices/cashEntrySlice';

export const store = configureStore({
  reducer: {
    api: apiReducer,
    market: marketReducer,
    auth: authReducer,
    roles: rolesReducer,
    coreRoles: coreRolesReducer,
    order: orderReducer,
    cashEntry: cashEntryReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;