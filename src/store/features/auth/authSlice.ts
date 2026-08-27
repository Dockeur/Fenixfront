import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axiosInstance from '@/src/api/axiosInstance';

interface User {
  id: number;
  name: string;
  email: string;
  gender: string;
  role: 'admin' | 'user';
  is_authorized_author: boolean;
  created_at: string;
}

interface LoginResponse {
  success: boolean;
  data: {
    token: string;
    user: User;
  };
}

interface RegisterResponse {
  success: boolean;
  data: {
    token: string;
    user: User;
  };
}

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

const getInitialState = (): AuthState => {
  if (typeof window === 'undefined') {
    return { user: null, token: null, loading: false, error: null };
  }

  try {
    const token = localStorage.getItem('fenix_token');
    const userStr = localStorage.getItem('fenix_user');
    const user = userStr ? JSON.parse(userStr) : null;
    return { user, token, loading: false, error: null };
  } catch {
    return { user: null, token: null, loading: false, error: null };
  }
};

export const loginUser = createAsyncThunk<
  { token: string; user: User },
  { email: string; password: string },
  { rejectValue: string }
>(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post<LoginResponse>('/login', credentials);
      const { token, user } = response.data.data;
      localStorage.setItem('fenix_token', token);
      localStorage.setItem('fenix_user', JSON.stringify(user));
      return { token, user };
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || 'Erreur lors de la connexion'
      );
    }
  }
);

export const registerUser = createAsyncThunk<
  { token: string; user: User },
  { name: string; email: string; password: string; password_confirmation: string; gender?: string },
  { rejectValue: string }
>(
  'auth/registerUser',
  async (data, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post<RegisterResponse>('/register', data);
      const { token, user } = response.data.data;
      localStorage.setItem('fenix_token', token);
      localStorage.setItem('fenix_user', JSON.stringify(user));
      return { token, user };
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || 'Erreur lors de l\'inscription'
      );
    }
  }
);

export const fetchCurrentUser = createAsyncThunk<
  User,
  void,
  { rejectValue: string }
>(
  'auth/fetchCurrentUser',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/authUser');
      return response.data.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || 'Session expirée'
      );
    }
  }
);

export const logoutUser = createAsyncThunk<void, void, { rejectValue: string }>(
  'auth/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      await axiosInstance.post('/logout');
    } catch {
      // ignore
    } finally {
      localStorage.removeItem('fenix_token');
      localStorage.removeItem('fenix_user');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: getInitialState(),
  reducers: {
    clearAuth: (state) => {
      state.user = null;
      state.token = null;
      state.loading = false;
      state.error = null;
      localStorage.removeItem('fenix_token');
      localStorage.removeItem('fenix_user');
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Erreur de connexion';
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Erreur d\'inscription';
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(fetchCurrentUser.rejected, (state) => {
        state.user = null;
        state.token = null;
        localStorage.removeItem('fenix_token');
        localStorage.removeItem('fenix_user');
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.error = null;
      });
  },
});

export const { clearAuth, clearError } = authSlice.actions;
export default authSlice.reducer;
