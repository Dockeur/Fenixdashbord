import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios, { AxiosError } from 'axios';
import { API_URL } from '../../components/Url';

// ----- Types -----
interface Credentials {
  email: string;
  password: string;
}

interface User {
  id: number;
  name: string;
  gender: string;
  role: string;
  email: string;
  email_verified_at: string | null;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

interface LoginResponse {
  token: string;
  user: User;
}

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

// ----- Async Thunks -----
export const loginUser = createAsyncThunk<
  LoginResponse,
  Credentials,
  { rejectValue: string }
>(
  'auth/loginUser',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.post<LoginResponse>(`${API_URL}/login`, credentials);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      return response.data;
    } catch (err) {
      const error = err as AxiosError;
      return thunkAPI.rejectWithValue(
        (error.response?.data as { message?: string })?.message || 'Erreur inconnue lors de la connexion'
      );
    }
  }
);

export const fetchCurrentUser = createAsyncThunk<User, void, { rejectValue: string }>(
  'auth/fetchUser',
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return rejectWithValue('Aucun jeton trouvé');
      const response = await axios.get<User>(`${API_URL}/user_presence`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (err) {
      const error = err as AxiosError;
      return rejectWithValue(
        (error.response?.data as { message?: string })?.message || 'Erreur lors de la récupération de l\'utilisateur'
      );
    }
  }
);

export const logoutUser = createAsyncThunk<void, void, { rejectValue: string }>(
  'auth/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        await axios.post(`${API_URL}/logout`, {}, { headers: { Authorization: `Bearer ${token}` } });
      }
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    } catch (err) {
      const error = err as AxiosError;
      return rejectWithValue(
        (error.response?.data as { message?: string })?.message || 'Erreur lors de la déconnexion'
      );
    }
  }
);

// ----- Initial State -----
const initialState: AuthState = {
  user: JSON.parse(localStorage.getItem('user') || 'null') as User | null,
  token: localStorage.getItem('token') || null,
  loading: false,
  error: null,
};

// ----- Slice -----
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuth: (state) => {
      state.user = null;
      state.token = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // loginUser
      .addCase(loginUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<LoginResponse>) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(loginUser.rejected, (state, action: PayloadAction<string | undefined>) => {
        state.loading = false;
        state.error = action.payload || 'Erreur de connexion';
      })

      // fetchCurrentUser
      .addCase(fetchCurrentUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchCurrentUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(fetchCurrentUser.rejected, (state, action: PayloadAction<string | undefined>) => {
        state.loading = false;
        state.user = null;
        state.token = null;
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        state.error = action.payload || 'Session expirée';
      })

      // logoutUser
      .addCase(logoutUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(logoutUser.fulfilled, (state) => { authSlice.caseReducers.clearAuth(state); })
      .addCase(logoutUser.rejected, (state, action: PayloadAction<string | undefined>) => {
        state.loading = false;
        state.error = action.payload || 'Erreur lors de la déconnexion';
        authSlice.caseReducers.clearAuth(state);
      });
  },
});

// ----- Exports -----
export const { clearAuth } = authSlice.actions;
export default authSlice.reducer;
