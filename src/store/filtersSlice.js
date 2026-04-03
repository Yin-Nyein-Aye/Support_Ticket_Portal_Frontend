// src/store/filtersSlice.js
import { createSlice } from "@reduxjs/toolkit";

const filtersSlice = createSlice({
  name: "filters",
  initialState: {
    status: "all",
    priority: "all",
    assignedUser: null,
    organization: null,
    search: "",
  },
  reducers: {
    setStatus: (state, action) => {
      state.status = action.payload;
    },
    setPriority: (state, action) => {
      state.priority = action.payload;
    },
    setAssignedUser: (state, action) => {
      state.assignedUser = action.payload;
    },
    setOrganization: (state, action) => {
      state.organization = action.payload;
    },
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    resetFilters: (state) => {
      state.status = "all";
      state.priority = "all";
      state.assignedUser = null;
      state.organization = null;
      state.search = "";
    },
  },
});

export const {
  setStatus,
  setPriority,
  setAssignedUser,
  setOrganization,
  setSearch,
  resetFilters,
} = filtersSlice.actions;
export default filtersSlice.reducer;
