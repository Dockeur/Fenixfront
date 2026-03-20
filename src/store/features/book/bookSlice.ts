import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import https from 'https';

const API_URL = 'https://backend.fenix-book.com';

// Instance axios avec SSL désactivé
const axiosInstance = axios.create({
  httpsAgent: new https.Agent({
    rejectUnauthorized: false
  })
});

// Interfaces
export interface Author {
  id: number;
  name: string;
  gender?: string;
  country?: string;
  imageauthor?: string;
  description?: string;
  date_nais?: string;
  email?: string;
}

export interface Book {
  id: number;
  title: string;
  description: string;
  category: string;
  language: string;
  image: string;
  status: string;
  niveau: string;
  pub_date: string;
  isbn?: string;
  price_n: string;
  price_p: string;
  user_id: string;
  author_id?: string;
  authors: Author[];
  created_at?: string;
  updated_at?: string;
}

interface BookState {
  books: Book[];
  selectedBook: Book | null;
  loading: boolean;
  error: string | null;
}

const initialState: BookState = {
  books: [],
  selectedBook: null,
  loading: false,
  error: null,
};

// Thunk pour récupérer tous les livres
export const fetchBooks = createAsyncThunk(
  'books/fetchBooks',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`${API_URL}/api/getbook`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Thunk pour récupérer les détails d'un livre
export const fetchBookDetails = createAsyncThunk(
  'books/fetchBookDetails',
  async (bookId: number, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`${API_URL}/api/getbybook/${bookId}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const bookSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    clearSelectedBook: (state) => {
      state.selectedBook = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action: PayloadAction<Book[]>) => {
        state.loading = false;
        state.books = action.payload;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchBookDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBookDetails.fulfilled, (state, action: PayloadAction<Book>) => {
        state.loading = false;
        state.selectedBook = action.payload;
      })
      .addCase(fetchBookDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearSelectedBook, clearError } = bookSlice.actions;
export default bookSlice.reducer;