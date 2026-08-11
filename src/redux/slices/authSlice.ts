import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import { isAxiosError } from "axios";
import { requestAuth } from "../../api/authMockApi";

type AuthState = {
  token: string | null;
  isLoading: boolean;
};

const initialState: AuthState = {
  token: localStorage.getItem("token") || null,
  isLoading: false,
};

export const login = createAsyncThunk<
  string,
  void,
  { extra: { requestAuth: typeof requestAuth } }
>("auth/login", async (_, { extra, rejectWithValue }) => {
  const { requestAuth } = extra;

  try {
    const response = await requestAuth.login();

    const { token } = response.data;

    localStorage.setItem("token", token);

    return token;
  } catch (error) {
    if (isAxiosError(error)) {
      return rejectWithValue(error.response?.data?.message || "Login failed");
    } else {
      return rejectWithValue("An unexpected error occurred");
    }
  }
});

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(login.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(
      login.fulfilled,
      (state, action: PayloadAction<AuthState["token"]>) => {
        state.isLoading = false;
        state.token = action.payload;
      },
    );
    builder.addCase(login.rejected, (state) => {
      state.isLoading = false;
    });
  },

  selectors: {
    selectToken: (state) => state.token,
    selectAuthProperty: (state) => state,
  },
});

export const { logout } = authSlice.actions;
export const { selectAuthProperty, selectToken } = authSlice.selectors;

export default authSlice.reducer;
