import { useState } from "react"; // ✅ FIX: removed unused "React" named import

const UserForm = ({ onSubmit, onBack, loading, error, success }) => {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = () => {
    if (!form.email || !form.password)
      return onSubmit(null, "Please fill all required fields.");
    if (tab === "register" && form.password !== form.confirmPassword)
      return onSubmit(null, "Passwords do not match.");
    if (form.password.length < 6)
      return onSubmit(null, "Password must be at least 6 characters.");
    onSubmit({ tab, ...form });
  };

  return (
    <div className="form-section">
      <h1 className="auth-title">{tab === "login" ? "Sign In" : "Register"}</h1>
      <p className="auth-subtitle">Customer Portal</p>

      <div className="tab-row">
        <button
          className={`tab-btn user-tab ${tab === "login" ? "active" : ""}`}
          onClick={() => setTab("login")}
        >
          Login
        </button>
        <button
          className={`tab-btn user-tab ${tab === "register" ? "active" : ""}`}
          onClick={() => setTab("register")}
        >
          Register
        </button>
      </div>

      {error && <div className="error-msg">⚠️ {error}</div>}
      {success && <div className="success-msg">✅ {success}</div>}

      {tab === "register" && (
        <div className="field-row">
          <div className="field-group">
            <label className="field-label">First Name *</label>
            <input
              className="field-input"
              placeholder="Jane"
              value={form.firstName}
              onChange={update("firstName")}
            />
          </div>
          <div className="field-group">
            <label className="field-label">Last Name</label>
            <input
              className="field-input"
              placeholder="Doe"
              value={form.lastName}
              onChange={update("lastName")}
            />
          </div>
        </div>
      )}

      <div className="field-group">
        <label className="field-label">Email Address *</label>
        <input
          className="field-input"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={update("email")}
        />
      </div>

      {tab === "register" && (
        <div className="field-group">
          <label className="field-label">Phone Number</label>
          <input
            className="field-input"
            type="tel"
            placeholder="+1 234 567 8900"
            value={form.phone}
            onChange={update("phone")}
          />
        </div>
      )}

      <div className="field-group">
        <label className="field-label">Password *</label>
        <input
          className="field-input"
          type="password"
          placeholder="Min. 6 characters"
          value={form.password}
          onChange={update("password")}
        />
      </div>

      {tab === "register" && (
        <div className="field-group">
          <label className="field-label">Confirm Password *</label>
          <input
            className="field-input"
            type="password"
            placeholder="Repeat password"
            value={form.confirmPassword}
            onChange={update("confirmPassword")}
          />
        </div>
      )}

      <button
        className="submit-btn user-submit"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading
          ? "PROCESSING..."
          : tab === "login"
            ? "SIGN IN →"
            : "CREATE ACCOUNT →"}
      </button>

      <span className="back-link" onClick={onBack}>
        ← Change access level
      </span>
    </div>
  );
};

export default UserForm;
