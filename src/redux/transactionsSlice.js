import { createSlice } from "@reduxjs/toolkit";

const savedTransactions = JSON.parse(
  localStorage.getItem("transactions") || "[]"
);

const transactionsSlice = createSlice({
  name: "transactions",

  initialState: {
    items: savedTransactions,
  },

  reducers: {
    addTransaction: (state, action) => {
      state.items.push({
        ...action.payload,
        id: Date.now(),
      });
    },

    deleteTransaction: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },
  },
});

export const { addTransaction, deleteTransaction } =
  transactionsSlice.actions;

export default transactionsSlice.reducer;