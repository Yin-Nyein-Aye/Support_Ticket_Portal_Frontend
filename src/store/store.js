import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import filtersReducer from "./filtersSlice";
import uiReducer from "./uiSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    filters: filtersReducer,
    ui: uiReducer,
  },
});

export default store;
