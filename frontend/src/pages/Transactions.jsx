const transactions = [
  { id: 1, name: "Groceries", amount: "-$42.50", date: "Jul 12" },
  { id: 2, name: "Client Invoice", amount: "+$1,200", date: "Jul 10" },
  { id: 3, name: "Ride Share", amount: "-$18.40", date: "Jul 9" }
];

export default function Transactions() {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Transactions</h2>
          <p className="muted">Track every income and expense in one place.</p>
        </div>
        <button className="secondary">Add Transaction</button>
      </div>
      <div className="table">
        {transactions.map((transaction) => (
          <div className="table-row" key={transaction.id}>
            <div>
              <strong>{transaction.name}</strong>
              <p className="muted">{transaction.date}</p>
            </div>
            <span className={transaction.amount.startsWith("-") ? "negative" : "positive"}>
              {transaction.amount}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
