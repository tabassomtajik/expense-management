
import { useState } from "react";
import { useExpenses } from "../context/useExpenses";

function TransactionForm() {
  const { addTransaction, categories, addCategory } = useExpenses();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("غذا");
  const [type, setType] = useState("expense");
  const [newCategory, setNewCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || Number(amount) <= 0 || !date) return;

    addTransaction({
      title,
      amount: Number(amount),
      date,
      category,
      type,
    });

    setTitle("");
    setAmount("");
    setDate("");
  };

  const handleCategory = () => {
    if (newCategory.trim()) {
      addCategory(newCategory);
      setCategory(newCategory.trim());
      setNewCategory("");
    }
  };

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <h2>ثبت تراکنش جدید</h2>

      <input
        type="text"
        placeholder="عنوان تراکنش"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="مبلغ"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        min="1"
        required
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <select value={type} onChange={(e) => setType(e.target.value)}>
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

      <div className="category-input">
        <input
          type="text"
          placeholder="دسته‌بندی جدید"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
        />

        <button type="button" onClick={handleCategory}>
          افزودن دسته
        </button>
      </div>

      <button type="submit">ثبت تراکنش</button>
    </form>
  );
}

export default TransactionForm;
