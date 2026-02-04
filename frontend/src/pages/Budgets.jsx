const budgets = [
  { category: "Housing", spent: 1250, limit: 1500 },
  { category: "Food", spent: 520, limit: 600 },
  { category: "Transport", spent: 210, limit: 300 }
];

export default function Budgets() {
  return (
    <section className="panel">
      <h2>Budgets</h2>
      <p className="muted">Monitor category budgets and adjust before month end.</p>
      <div className="stack">
        {budgets.map((budget) => {
          const percent = Math.round((budget.spent / budget.limit) * 100);
          return (
            <div className="budget" key={budget.category}>
              <div className="budget-header">
                <strong>{budget.category}</strong>
                <span>
                  ${budget.spent} / ${budget.limit}
                </span>
              </div>
              <div className="progress">
                <div className="progress-bar" style={{ width: `${percent}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
