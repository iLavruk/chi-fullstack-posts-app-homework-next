import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { userActions } from '@/api';

import { type AuthPayload, type AuthResponse } from '@/types';

type UserState = {
    token: string | null;
    isAuthenticated: boolean;
    hydrated: boolean;
    loading: boolean;
    error: string | null;
};

const setTokenInStorage = (token: string | null) => {
    if (typeof window === 'undefined') {
        return;
    }

    if (token) {
        localStorage.setItem('token', token);
    } else {
        localStorage.removeItem('token');
    }
};

const initialState: UserState = {
    token: null,
    isAuthenticated: false,
    hydrated: false,
    loading: false,
    error: null,
};

const loginUser = createAsyncThunk<AuthResponse, AuthPayload, { rejectValue: string }>(
    'user/login',
    async (payload, thunkApi) => {
        try {
            const data = await userActions.login(payload);
            return data;
        } catch {
            return thunkApi.rejectWithValue('Login failed');
        }
    },
);

const registerUser = createAsyncThunk<AuthResponse, AuthPayload, { rejectValue: string }>(
    'user/register',
    async (payload, thunkApi) => {
        try {
            const data = await userActions.register(payload);
            return data;
        } catch {
            return thunkApi.rejectWithValue('Register failed');
        }
    },
);

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        logout(state) {
            state.token = null;
            state.isAuthenticated = false;
            state.loading = false;
            state.error = null;
            setTokenInStorage(null);
        },
        setToken(state, action: PayloadAction<string>) {
            state.token = action.payload;
            state.isAuthenticated = true;
            setTokenInStorage(action.payload);
        },
        setHydrated(state, action: PayloadAction<boolean>) {
            state.hydrated = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            //login
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.token = action.payload.access_token;
                state.isAuthenticated = true;
                setTokenInStorage(action.payload.access_token);
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Login failed';
            })

            //register
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false;
                state.token = action.payload.access_token;
                state.isAuthenticated = true;
                setTokenInStorage(action.payload.access_token);
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Register failed';
            });
    },
});

export const { logout, setToken, setHydrated } = userSlice.actions;
export { loginUser, registerUser };
export default userSlice.reducer;
