import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";
import { setSession } from "../utils/auth";
import "./Auth.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const errors = {};
    if (!name.trim()) errors.name = "Enter your name";
    if (!email.trim()) errors.email = "Enter your email";
    if (!password) {
      errors.password = "Choose a password";
    } else if (password.length < 6) {
      errors.password = "Use at least 6 characters";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await registerUser({ name: name.trim(), email: email.trim(), password });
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
            Start a fresh <em>card index</em> for your work.
          </h1>
          <p>
            Create an account to organize tasks by priority, track status,
            and never lose the thread again.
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
            <span className="auth-eyebrow">Get started</span>
            <h2>Create your account</h2>
            <p>It only takes a moment.</p>
          </div>

          {formError && <div className="auth-banner">{formError}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                placeholder="Ada Lovelace"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={fieldErrors.name ? "has-error" : ""}
                autoComplete="name"
              />
              {fieldErrors.name && (
                <div className="field-error">{fieldErrors.name}</div>
              )}
            </div>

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
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={fieldErrors.password ? "has-error" : ""}
                autoComplete="new-password"
              />
              {fieldErrors.password && (
                <div className="field-error">{fieldErrors.password}</div>
              )}
            </div>

            <button className="auth-submit" type="submit" disabled={submitting}>
              {submitting && <span className="spinner" />}
              {submitting ? "Creating account..." : "Create account"}
            </button>
          </form>

          <div className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
