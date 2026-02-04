export default function Settings() {
  return (
    <section className="panel">
      <h2>Settings</h2>
      <form className="form">
        <label>
          Full Name
          <input type="text" placeholder="Alex Johnson" />
        </label>
        <label>
          Currency
          <select>
            <option>USD</option>
            <option>EUR</option>
            <option>GBP</option>
          </select>
        </label>
        <label>
          Email
          <input type="email" placeholder="alex@example.com" />
        </label>
        <div className="actions">
          <button className="primary" type="submit">Save Changes</button>
          <button className="secondary" type="button">Logout</button>
        </div>
      </form>
    </section>
  );
}
