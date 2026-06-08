import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

export default function RegisterForm() {
  const navigate = useNavigate();
  const { error, isLoading, register } = useAuth();
  const [form, setForm] = useState({
    email: "",
    username: "",
    full_name: "",
    password: "",
  });

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    await register(form);
    navigate("/login", {
      replace: true,
      state: {
        registered: true,
        email: form.email,
      },
    });
  };

  return (
    <form className="stack" onSubmit={handleSubmit}>
      {error ? <div className="error-message">{error}</div> : null}
      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          required
        />
      </div>
      <div className="field">
        <label htmlFor="username">Username</label>
        <input
          id="username"
          value={form.username}
          onChange={(event) => setForm({ ...form, username: event.target.value })}
          required
        />
      </div>
      <div className="field">
        <label htmlFor="full_name">Full name</label>
        <input
          id="full_name"
          value={form.full_name}
          onChange={(event) => setForm({ ...form, full_name: event.target.value })}
        />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          minLength={8}
          value={form.password}
          onChange={(event) => setForm({ ...form, password: event.target.value })}
          required
        />
      </div>
      <button className="btn-primary" disabled={isLoading} type="submit">
        {isLoading ? "Creating..." : "Create account"}
      </button>
      <div className="muted">
        Already have an account? <Link to="/login">Sign in</Link>
      </div>
    </form>
  );
}
