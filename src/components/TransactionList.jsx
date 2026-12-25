
import { useDispatch, useSelector } from "react-redux";
import { deleteTransaction } from "../redux/transactionsSlice";

function TransactionList({
  search,
  categoryFilter,
  typeFilter,
  startDate,
  endDate,
}) {
  const dispatch = useDispatch();

  const transactions = useSelector(
    (state) => state.transactions.items
  );

  const filteredTransactions = transactions.filter((item) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      item.title.toLowerCase().includes(searchText) ||
      String(item.amount).includes(searchText);

    const matchesCategory =
      categoryFilter === "all" ||
      item.category === categoryFilter;

    const matchesType =
      typeFilter === "all" ||
      item.type === typeFilter;

    const matchesStartDate =
      !startDate || item.date >= startDate;

    const matchesEndDate =
      !endDate || item.date <= endDate;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesType &&
      matchesStartDate &&
      matchesEndDate
    );
  });

  return (
    <div className="transaction-list">
      <h2>لیست تراکنش‌ها</h2>

      {filteredTransactions.length === 0 ? (
        <p>تراکنشی پیدا نشد.</p>
      ) : (
        filteredTransactions.map((item) => (
          <div className="transaction-item" key={item.id}>
            <div>
              <strong>{item.title}</strong>
              <p>
                {item.category} | {item.date}
              </p>
            </div>

            <div className="transaction-info">
              <span
                className={
                  item.type === "income"
                    ? "income"
                    : "expense"
                }
              >
                {item.type === "income" ? "+" : "-"}
                {item.amount.toLocaleString("fa-IR")} تومان
              </span>

              <button
                type="button"
                className="delete-button"
                onClick={() => dispatch(deleteTransaction(item.id))}
              >
                حذف
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default TransactionList;
