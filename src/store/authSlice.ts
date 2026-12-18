
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { AuthState, AuthCredentials } from '@/types/auth';

const initialState: AuthState = {
  email: '',
  password: '',
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,

  reducers: {
    saveCredentials: (
      state,
      action: PayloadAction<AuthCredentials>,
    ) => {
      state.email = action.payload.email;
      state.password = action.payload.password;
      state.isAuthenticated = true;
    },

    logout: (state) => {
      state.email = '';
      state.password = '';
      state.isAuthenticated = false;
    },
  },
});

export const { saveCredentials, logout } = authSlice.actions;

export default authSlice.reducer;
