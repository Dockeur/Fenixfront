import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axiosInstance from '@/src/api/axiosInstance';

export interface Author {
  id: number;
  name: string;
  gender: string;
  country: string;
  imageauthor: string;
  description: string;
  date_nais: string;
  email: string;
}

export interface AuthorDetail extends Author {
  books: any[];
  events: any[];
  created_at: string;
  updated_at: string;
}

interface AuthorState {
  authors: Author[];
  selectedAuthor: AuthorDetail | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthorState = {
  authors: [],
  selectedAuthor: null,
  loading: false,
  error: null,
};

export const fetchAuthors = createAsyncThunk<Author[], void>(
  'authors/fetchAuthors',
  async (_, thunkAPI) => {
    try {
      const response = await axiosInstance.get('/allauthor');
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Erreur lors du chargement des auteurs'
      );
    }
  }
);

export const fetchAuthorDetails = createAsyncThunk<AuthorDetail, number>(
  'authors/fetchAuthorDetails',
  async (authorId, thunkAPI) => {
    try {
      const response = await axiosInstance.get(`/getbyauthor/${authorId}`);
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Auteur introuvable'
      );
    }
  }
);

const authorSlice = createSlice({
  name: 'authors',
  initialState,
  reducers: {
    clearSelectedAuthor: (state) => {
      state.selectedAuthor = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAuthors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAuthors.fulfilled, (state, action) => {
        state.loading = false;
        state.authors = action.payload;
      })
      .addCase(fetchAuthors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchAuthorDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.selectedAuthor = null;
      })
      .addCase(fetchAuthorDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedAuthor = action.payload;
      })
      .addCase(fetchAuthorDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.selectedAuthor = null;
      });
  },
});

export const { clearSelectedAuthor } = authorSlice.actions;
export default authorSlice.reducer;
