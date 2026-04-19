import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Background3D from "../components/Background3D";

const demoAccounts = [
  { label: "Attendee Demo", email: "fan@stadiumops.ai", password: "fan123" },
  { label: "Admin Demo", email: "admin@stadiumops.ai", password: "admin123" }
];

export default function LoginPage() {
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: demoAccounts[0].email, password: demoAccounts[0].password });

  const handleSubmit = async (event) => {
    event.preventDefault();
    const user = await login(form);
    navigate(user.role === "admin" ? "/admin" : "/");
  };

  return (
    <>
      <Background3D />
      <div className="login-screen">
        <section className="login-panel card">
        <p className="eyebrow">Smart Event Experience Management</p>
        <h1>Build a smoother stadium experience.</h1>
        <p className="muted">Track crowd density, reduce wait times, guide parking, and coordinate live event operations from one platform.</p>

        <div className="demo-buttons">
          {demoAccounts.map((account) => (
            <button
              key={account.label}
              type="button"
              className="demo-button"
              onClick={() => setForm({ email: account.email, password: account.password })}
            >
              {account.label}
            </button>
          ))}
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} />
          </label>
          <label>
            Password
            <input type="password" value={form.password} onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))} />
          </label>
          <button type="submit" className="primary-button" disabled={loading}>{loading ? "Signing in..." : "Enter Dashboard"}</button>
          {error && <p className="error-text">{error}</p>}
        </form>
      </section>
      </div>
    </>
  );
}
