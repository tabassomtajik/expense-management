
import { useEffect, useState } from "react";
import { ExpenseContext } from "./ExpenseContext";

export function ExpenseProvider({ children }) {
  const [categories, setCategories] = useState(() => {
    return JSON.parse(
      localStorage.getItem("categories") ||
      '["غذا","حمل و نقل","قبوض","تفریح","خرید","سایر"]'
    );
  });

  useEffect(() => {
    localStorage.setItem(
      "categories",
      JSON.stringify(categories)
    );
  }, [categories]);

  const addCategory = (category) => {
    const newCategory = category.trim();

    if (
      newCategory &&
      !categories.includes(newCategory)
    ) {
      setCategories((prev) => [...prev, newCategory]);
    }
  };

  return (
    <ExpenseContext.Provider
      value={{ categories, addCategory }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}
