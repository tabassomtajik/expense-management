
import { useContext } from "react";
import { ExpenseContext } from "./ExpenseContext";

export const useExpenses = () => {
  return useContext(ExpenseContext);
};
