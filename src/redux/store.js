import { configureStore } from "@reduxjs/toolkit";
import transactionsReducer from "./transactionsSlice";

export const store = configureStore({
  reducer: {
    transactions: transactionsReducer,
  },
});

store.subscribe(() => {
  const transactions = store.getState().transactions.items;

  localStorage.setItem(
    "transactions",
    JSON.stringify(transactions)
  );
});