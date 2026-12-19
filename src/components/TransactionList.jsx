
import { useExpenses } from "../context/useExpenses";

function TransactionList() {
  const { transactions, deleteTransaction } = useExpenses();

  return (
    <div className="transaction-list">
      <h2>تراکنش‌ها</h2>

      {transactions.length === 0 && <p>هنوز تراکنشی ثبت نشده است.</p>}

      {transactions.map((item) => (
        <div className="transaction-item" key={item.id}>
          <div>
            <h3>{item.title}</h3>
            <p>
              {item.category} | {item.date}
            </p>
          </div>

          <div>
            <strong className={item.type}>
              {item.type === "income" ? "+" : "-"}
              {item.amount.toLocaleString("fa-IR")}
            </strong>

            <button onClick={() => deleteTransaction(item.id)}>
              حذف
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TransactionList;
