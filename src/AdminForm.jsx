import { useState } from "react"; // ✅ FIX: removed unused "React" named import (not needed in modern React/Vite)

const AdminForm = ({ onSubmit, onBack, loading, error, success }) => {
  const [form, setForm] = useState({
    adminId: "",
    adminName: "",
    email: "",
    password: "",
  });

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = () => {
    if (!form.adminId || !form.adminName || !form.email || !form.password) {
      return onSubmit(null, "All fields are required.");
    }
    onSubmit(form);
  };

  return (
    <div className="form-section">
      <h1 className="auth-title">ADMIN ACCESS</h1>
      <div className="badge">🔒 Restricted Portal</div>

      {error && <div className="error-msg">⚠️ {error}</div>}
      {success && <div className="success-msg">✅ {success}</div>}

      <div className="field-group">
        <label className="field-label">Admin ID *</label>
        {/* 🔌 BACKEND: This ID is verified server-side against your admin table */}
        <input
          className="field-input"
          placeholder="e.g. ADMIN001"
          value={form.adminId}
          onChange={update("adminId")}
        />
      </div>

      <div className="field-group">
        <label className="field-label">Full Name *</label>
        <input
          className="field-input"
          placeholder="Your full name"
          value={form.adminName}
          onChange={update("adminName")}
        />
      </div>

      <div className="field-group">
        <label className="field-label">Gmail Address *</label>
        <input
          className="field-input"
          type="email"
          placeholder="admin@gmail.com"
          value={form.email}
          onChange={update("email")}
        />
      </div>

      <div className="field-group">
        <label className="field-label">Password *</label>
        <input
          className="field-input"
          type="password"
          placeholder="Admin password"
          value={form.password}
          onChange={update("password")}
        />
      </div>

      <button
        className="submit-btn admin-submit"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "VERIFYING..." : "ENTER DASHBOARD →"}
      </button>

      <span className="back-link" onClick={onBack}>
        ← Change access level
      </span>
    </div>
  );
};

export default AdminForm;
