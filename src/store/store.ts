import { configureStore } from '@reduxjs/toolkit';
import bookReducer from './features/book/bookSlice';
import authorReducer from './features/author/authorSlice';
import authReducer from './features/auth/authSlice';

export const store = configureStore({
  reducer: {
    books: bookReducer,
    authors: authorReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
