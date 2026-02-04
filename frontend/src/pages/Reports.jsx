const reports = [
  { label: "Top Category", value: "Housing" },
  { label: "Largest Expense", value: "$620" },
  { label: "Best Savings Month", value: "June" }
];

export default function Reports() {
  return (
    <section className="panel">
      <h2>Reports</h2>
      <p className="muted">Monthly insights based on your transactions.</p>
      <div className="grid cards">
        {reports.map((item) => (
          <div className="card" key={item.label}>
            <p className="muted">{item.label}</p>
            <h3>{item.value}</h3>
          </div>
        ))}
      </div>
      <div className="chart-placeholder" />
    </section>
  );
}
