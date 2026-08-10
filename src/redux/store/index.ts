import { configureStore } from "@reduxjs/toolkit";

import { requestAuth } from "../../api/authMockApi";

import authReducer from "../slices/authSlice";
import uiReducer from "../slices/uiSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware({ thunk: { extraArgument: { requestAuth } } });
  },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
