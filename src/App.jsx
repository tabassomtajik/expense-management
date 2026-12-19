import { useExpenses } from "./context/useExpenses";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Charts from "./components/Charts";



function App() {
  const { transactions } = useExpenses();

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="app">
      <header>
        <h1>مدیریت هزینه‌ها</h1>
        <p>مدیریت ساده درآمد و مخارج روزانه</p>
      </header>

      <section className="summary">
        <div>
          <h3>مجموع درآمد</h3>
          <p>{income.toLocaleString("fa-IR")}</p>
        </div>

        <div>
          <h3>مجموع هزینه</h3>
          <p>{expense.toLocaleString("fa-IR")}</p>
        </div>

        <div>
          <h3>موجودی</h3>
          <p>{(income - expense).toLocaleString("fa-IR")}</p>
        </div>
      </section>

      <TransactionForm />

      <TransactionList />

      <Charts />
    </div>
  );
}

export default App;
