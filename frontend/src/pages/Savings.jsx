const goals = [
  { name: "Emergency Fund", current: 820, target: 2000 },
  { name: "New Laptop", current: 450, target: 1200 }
];

export default function Savings() {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Savings Goals</h2>
          <p className="muted">Stay on track with your savings milestones.</p>
        </div>
        <button className="secondary">Add Goal</button>
      </div>
      <div className="stack">
        {goals.map((goal) => {
          const percent = Math.round((goal.current / goal.target) * 100);
          return (
            <div className="card" key={goal.name}>
              <div className="budget-header">
                <strong>{goal.name}</strong>
                <span>
                  ${goal.current} / ${goal.target}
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
