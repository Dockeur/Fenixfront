// src/store/features/author/authorSlice.ts

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axiosInstance from '@/src/api/axiosInstance'; // Assurez-vous que ce chemin est correct

// --- Interfaces (Types TypeScript) ---

export interface Author {
    id: number;
    name: string;
    gender: 'male' | 'female' | 'other' | string;
    country: string;
    imageauthor: string;
    description: string;
    date_nais: string;
    email: string;
}

interface AuthorState {
    authors: Author[];
    selectedAuthor: Author | null; // Pour les détails d'un auteur
    loading: boolean;
    error: string | null;
}

const initialState: AuthorState = {
    authors: [],
    selectedAuthor: null,
    loading: false,
    error: null,
};

// --- Thunks Asynchrones ---

// 1. Thunk pour récupérer TOUS les auteurs ('allauthor')
export const fetchAuthors = createAsyncThunk<Author[], void>(
    'authors/fetchAuthors',
    async (_, thunkAPI) => {
        try {
            const response = await axiosInstance.get(`/allauthor`);
            return response.data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des auteurs');
        }
    }
);

// 2. Thunk pour récupérer les DÉTAILS d'un auteur par ID ('getbyauthor/{id}')
export const fetchAuthorDetails = createAsyncThunk<Author, number>(
    'authors/fetchAuthorDetails',
    async (authorId, thunkAPI) => {
        try {
            const response = await axiosInstance.get(`/getbyauthor/${authorId}`);
            return response.data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || `Erreur lors du chargement de l'auteur ${authorId}`);
        }
    }
);

// --- Slice Redux ---

const authorSlice = createSlice({
    name: 'authors',
    initialState,
    reducers: {
        clearSelectedAuthor: (state) => {
            state.selectedAuthor = null;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // --- Gestion de fetchAuthors (Liste) ---
            .addCase(fetchAuthors.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAuthors.fulfilled, (state, action: PayloadAction<Author[]>) => {
                state.loading = false;
                state.authors = action.payload;
            })
            .addCase(fetchAuthors.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            // --- Gestion de fetchAuthorDetails (Détail) ---
            .addCase(fetchAuthorDetails.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.selectedAuthor = null;
            })
            .addCase(fetchAuthorDetails.fulfilled, (state, action: PayloadAction<Author>) => {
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