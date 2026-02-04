export default function Login() {
  return (
    <section className="panel">
      <h2>Login</h2>
      <p>Enter your email to receive a one-time passcode.</p>
      <form className="form">
        <label>
          Email
          <input type="email" placeholder="you@example.com" />
        </label>
        <button className="primary" type="submit">Request OTP</button>
      </form>
      <div className="divider" />
      <label>
        OTP
        <input type="text" placeholder="123456" />
      </label>
      <button className="secondary">Verify OTP</button>
    </section>
  );
}
