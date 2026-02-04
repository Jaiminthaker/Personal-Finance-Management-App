export default function Onboarding() {
  return (
    <section className="panel">
      <h2>Onboarding</h2>
      <p>Tell us about your goals so we can personalize your dashboard.</p>
      <form className="form">
        <label>
          Income Range
          <select>
            <option>Below $2,000</option>
            <option>$2,000 - $5,000</option>
            <option>$5,000 - $10,000</option>
            <option>Above $10,000</option>
          </select>
        </label>
        <label>
          Primary Goal
          <select>
            <option>Save for emergencies</option>
            <option>Pay down debt</option>
            <option>Grow investments</option>
            <option>Improve budgeting</option>
          </select>
        </label>
        <label>
          Currency
          <select>
            <option>USD</option>
            <option>EUR</option>
            <option>GBP</option>
          </select>
        </label>
        <button className="primary" type="submit">Continue</button>
      </form>
    </section>
  );
}
