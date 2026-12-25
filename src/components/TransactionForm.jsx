
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTransaction } from "../redux/transactionsSlice";
import { useExpenses } from "../context/useExpenses";

function TransactionForm() {
  const dispatch = useDispatch();
  const { categories, addCategory } = useExpenses();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [category, setCategory] = useState("غذا");
  const [type, setType] = useState("expense");
  const [newCategory, setNewCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || Number(amount) <= 0) {
      return;
    }

    let selectedCategory = category;

    if (newCategory.trim()) {
      addCategory(newCategory);
      selectedCategory = newCategory.trim();
    }

    dispatch(
      addTransaction({
        title,
        amount: Number(amount),
        date,
        category: selectedCategory,
        type,
      })
    );

    setTitle("");
    setAmount("");
    setNewCategory("");
    setCategory("غذا");
  };

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <h2>ثبت تراکنش جدید</h2>

      <input
        type="text"
        placeholder="عنوان تراکنش"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="مبلغ"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="expense">هزینه</option>
        <option value="income">درآمد</option>
      </select>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="دسته‌بندی جدید (اختیاری)"
        value={newCategory}
        onChange={(e) => setNewCategory(e.target.value)}
      />

      <button type="submit">ثبت تراکنش</button>
    </form>
  );
}

export default TransactionForm;
