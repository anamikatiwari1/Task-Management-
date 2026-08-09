import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";
import { setSession } from "../utils/auth";
import "./Auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const errors = {};
    if (!email.trim()) errors.email = "Enter your email";
    if (!password) errors.password = "Enter your password";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await loginUser({ email: email.trim(), password });
      setSession(res.data.token, res.data.user);
      navigate("/dashboard");
    } catch (err) {
      setFormError(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-screen">
      <aside className="auth-cover">
        <div className="auth-cover-mark">
          <span className="dot" />
          TaskFlow
        </div>

        <div className="auth-cover-body">
          <h1>
            Every task, <em>filed</em> in its place.
          </h1>
          <p>
            A calm, card-based way to track what's next — sign in to pick up
            right where you left off.
          </p>
          <div className="auth-cover-stack">
            <div className="card c1" />
            <div className="card c2" />
            <div className="card c3" />
          </div>
        </div>

        <div className="auth-cover-foot">taskflow · personal task index</div>
      </aside>

      <div className="auth-form-side">
        <div className="auth-card">
          <div className="auth-card-head">
            <span className="auth-eyebrow">Welcome back</span>
            <h2>Sign in</h2>
            <p>Enter your details to open your dashboard.</p>
          </div>

          {formError && <div className="auth-banner">{formError}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={fieldErrors.email ? "has-error" : ""}
                autoComplete="email"
              />
              {fieldErrors.email && (
                <div className="field-error">{fieldErrors.email}</div>
              )}
            </div>

            <div className="auth-field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={fieldErrors.password ? "has-error" : ""}
                autoComplete="current-password"
              />
              {fieldErrors.password && (
                <div className="field-error">{fieldErrors.password}</div>
              )}
            </div>

            <button className="auth-submit" type="submit" disabled={submitting}>
              {submitting && <span className="spinner" />}
              {submitting ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="auth-switch">
            New to TaskFlow? <Link to="/register">Create an account</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
