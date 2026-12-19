
import { useExpenses } from "../context/useExpenses";

function Charts() {
  const { transactions } = useExpenses();

  const expenses = transactions.filter(
    (item) => item.type === "expense"
  );

  const categories = [...new Set(expenses.map((item) => item.category))];

  const colors = ["#7655db", "#f0a44b", "#35a99a", "#e36c83", "#5687d8", "#999"];

  const totalExpense = expenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  let currentAngle = 0;

  const pieParts = categories.map((category, index) => {
    const value = expenses
      .filter((item) => item.category === category)
      .reduce((sum, item) => sum + item.amount, 0);

    const start = currentAngle;
    currentAngle += totalExpense ? (value / totalExpense) * 360 : 0;

    return `${colors[index % colors.length]} ${start}deg ${currentAngle}deg`;
  });

  const dailyData = {};

  transactions.forEach((item) => {
    if (!dailyData[item.date]) {
      dailyData[item.date] = { income: 0, expense: 0 };
    }

    dailyData[item.date][item.type] += item.amount;
  });

  const dates = Object.keys(dailyData).sort();

  const maxValue = Math.max(
    1,
    ...dates.flatMap((date) => [
      dailyData[date].income,
      dailyData[date].expense,
    ])
  );

  const getPoints = (type) =>
    dates
      .map((date, index) => {
        const x = dates.length === 1 ? 50 : (index / (dates.length - 1)) * 300 + 10;
        const y = 110 - (dailyData[date][type] / maxValue) * 100;
        return `${x},${y}`;
      })
      .join(" ");

  return (
    <div className="charts">
      <div className="chart-card">
        <h2>هزینه‌ها بر اساس دسته‌بندی</h2>

        {totalExpense > 0 ? (
          <div className="pie-chart">
            <div
              className="pie"
              style={{
                background: `conic-gradient(${pieParts.join(", ")})`,
              }}
            />
            <div className="legend">
              {categories.map((category, index) => (
                <p key={category}>
                  <span
                    style={{
                      background: colors[index % colors.length],
                    }}
                  />
                  {category}
                </p>
              ))}
            </div>
          </div>
        ) : (
          <p>هنوز هزینه‌ای ثبت نشده است.</p>
        )}
      </div>

      <div className="chart-card">
        <h2>روند درآمد و هزینه</h2>

        {dates.length > 0 ? (
          <>
            <svg viewBox="0 0 320 130" className="line-chart">
              <polyline
                points={getPoints("income")}
                fill="none"
                stroke="#35a99a"
                strokeWidth="3"
              />

              <polyline
                points={getPoints("expense")}
                fill="none"
                stroke="#e36c83"
                strokeWidth="3"
              />
            </svg>

            <p className="chart-label">
              <span>● درآمد</span>
              <span>● هزینه</span>
            </p>
            <p className="chart-dates">
              {dates[0]} تا {dates[dates.length - 1]}
            </p>
          </>
        ) : (
          <p>اطلاعاتی برای نمایش وجود ندارد.</p>
        )}
      </div>
    </div>
  );
}

export default Charts;
