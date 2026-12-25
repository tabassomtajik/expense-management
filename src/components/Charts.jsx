
import { useSelector } from "react-redux";

function Charts() {
  const transactions = useSelector(
    (state) => state.transactions.items
  );

  const expenses = transactions.filter(
    (item) => item.type === "expense"
  );

  const totalExpenses = expenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const categoryTotals = expenses.reduce((result, item) => {
    result[item.category] =
      (result[item.category] || 0) + item.amount;

    return result;
  }, {});

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expense = totalExpenses;
  const maxAmount = Math.max(income, expense, 1);

  return (
    <div className="charts">
      <div className="chart-card">
        <h2>هزینه‌ها بر اساس دسته‌بندی</h2>

        {Object.entries(categoryTotals).length === 0 ? (
          <p>هنوز هزینه‌ای ثبت نشده است.</p>
        ) : (
          Object.entries(categoryTotals).map(
            ([category, amount]) => {
              const percentage =
                totalExpenses > 0
                  ? (amount / totalExpenses) * 100
                  : 0;

              return (
                <div className="category-chart" key={category}>
                  <div className="category-label">
                    <span>{category}</span>
                    <span>
                      {amount.toLocaleString("fa-IR")} تومان
                    </span>
                  </div>

                  <div className="progress">
                    <div
                      className="progress-fill"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            }
          )
        )}
      </div>

      <div className="chart-card">
        <h2>مقایسه درآمد و هزینه</h2>

        <div className="bar-chart">
          <div className="bar-item">
            <span>درآمد</span>
            <div className="bar">
              <div
                className="income-bar"
                style={{
                  width: `${(income / maxAmount) * 100}%`,
                }}
              />
            </div>
            <strong>{income.toLocaleString("fa-IR")}</strong>
          </div>

          <div className="bar-item">
            <span>هزینه</span>
            <div className="bar">
              <div
                className="expense-bar"
                style={{
                  width: `${(expense / maxAmount) * 100}%`,
                }}
              />
            </div>
            <strong>{expense.toLocaleString("fa-IR")}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Charts;
