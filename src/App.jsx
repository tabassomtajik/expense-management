
import { useState } from "react";
import { useSelector } from "react-redux";
import { useExpenses } from "./context/useExpenses";

import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Charts from "./components/Charts";

function App() {
  const transactions = useSelector(
    (state) => state.transactions.items
  );

  const { categories } = useExpenses();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = income - expense;

  return (
    <main className="container">
      <header className="page-header">
        <div>
          <h1>مدیریت مالی من</h1>
          <p>درآمد و هزینه‌هایت را مدیریت کن.</p>
        </div>
      </header>

      <section className="summary">
        <div className="summary-card">
          <span>کل درآمد</span>
          <h2>{income.toLocaleString("fa-IR")} تومان</h2>
        </div>

        <div className="summary-card">
          <span>کل هزینه</span>
          <h2>{expense.toLocaleString("fa-IR")} تومان</h2>
        </div>

        <div className="summary-card">
          <span>موجودی</span>
          <h2>{balance.toLocaleString("fa-IR")} تومان</h2>
        </div>
      </section>

      <TransactionForm />

      <section className="filters">
        <h2>جست‌وجو و فیلتر</h2>

        <input
          type="text"
          placeholder="جست‌وجو بر اساس عنوان یا مبلغ"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">همه دسته‌بندی‌ها</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="all">همه تراکنش‌ها</option>
          <option value="income">درآمد</option>
          <option value="expense">هزینه</option>
        </select>

        <label>از تاریخ</label>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />

        <label>تا تاریخ</label>
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </section>

      <TransactionList
        search={search}
        categoryFilter={categoryFilter}
        typeFilter={typeFilter}
        startDate={startDate}
        endDate={endDate}
      />

      <Charts />
    </main>
  );
}

export default App;
