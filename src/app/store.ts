import { configureStore } from '@reduxjs/toolkit';
import { shitheadApi } from '../services/api';

export const store = configureStore({
  reducer: {
    [shitheadApi.reducerPath]: shitheadApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(shitheadApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
