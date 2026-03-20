import { configureStore } from '@reduxjs/toolkit';
import bookReducer from './features/book/bookSlice';
import authorReducer from './features/author/authorSlice';

export const store = configureStore({
  reducer: {
    books: bookReducer,
    authors: authorReducer,
  },
});

// Inférer les types 'RootState' et 'AppDispatch' à partir du store lui-même
// C'est le type de l'état global de toute l'application
export type RootState = ReturnType<typeof store.getState>;

// C'est le type de la fonction store.dispatch
export type AppDispatch = typeof store.dispatch;