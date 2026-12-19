import { useEffect, useState } from "react";
import { ExpenseContext } from "./ExpenseContext";

export function ExpenseProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    return JSON.parse(localStorage.getItem("transactions")) || [];
  });

  const [categories, setCategories] = useState([
    "غذا",
    "حمل و نقل",
    "قبوض",
    "تفریح",
    "خرید",
    "سایر",
  ]);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions((prev) => [
      ...prev,
      { ...transaction, id: Date.now() },
    ]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const addCategory = (category) => {
    if (category.trim() && !categories.includes(category.trim())) {
      setCategories((prev) => [...prev, category.trim()]);
    }
  };

  return (
    <ExpenseContext.Provider
      value={{
        transactions,
        categories,
        addTransaction,
        deleteTransaction,
        addCategory,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}