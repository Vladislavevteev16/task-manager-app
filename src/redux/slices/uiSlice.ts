import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { Status } from "../../types/task.types";

type UiState = {
  statusFilter: Status | "all";
  searchQuery: string;
  isCreateModalOpen: boolean;
};

const initialState: UiState = {
  statusFilter: "all",
  searchQuery: "",
  isCreateModalOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setStatusFilter: (state, action: PayloadAction<Status | "all">) => {
      state.statusFilter = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    resetFilters: (state) => {
      state.statusFilter = "all";
      state.searchQuery = "";
    },

    openCreateModal: (state) => {
      state.isCreateModalOpen = true;
    },
    closeCreateModal: (state) => {
      state.isCreateModalOpen = false;
    },
  },
  selectors: {
    selectIsOpenCreateModal: (state) => state.isCreateModalOpen,
    selectStatusFilter: (state) => state.statusFilter,
    selectSearchQuery: (state) => state.searchQuery,
  },
});

export const {
  setStatusFilter,
  setSearchQuery,
  resetFilters,
  openCreateModal,
  closeCreateModal,
} = uiSlice.actions;

export const {
  selectIsOpenCreateModal,
  selectSearchQuery,
  selectStatusFilter,
} = uiSlice.selectors;

export default uiSlice.reducer;
