const summary = [
  { label: "Income", value: "$4,820" },
  { label: "Expenses", value: "$2,940" },
  { label: "Net", value: "$1,880" },
  { label: "Budget Used", value: "62%" }
];

const categories = [
  { name: "Housing", amount: "$1,250" },
  { name: "Food", amount: "$520" },
  { name: "Transport", amount: "$210" }
];

export default function Dashboard() {
  return (
    <section className="stack">
      <div className="grid cards">
        {summary.map((item) => (
          <div className="card" key={item.label}>
            <p className="muted">{item.label}</p>
            <h3>{item.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid two">
        <div className="panel">
          <h2>Spending by Category</h2>
          <ul className="list">
            {categories.map((category) => (
              <li key={category.name}>
                <span>{category.name}</span>
                <strong>{category.amount}</strong>
              </li>
            ))}
          </ul>
        </div>
        <div className="panel">
          <h2>Monthly Trend</h2>
          <p className="muted">Charts will render here once connected to data.</p>
          <div className="chart-placeholder" />
        </div>
      </div>
    </section>
  );
}
