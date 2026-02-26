import { useState } from "react";
import UserForm from "./UserForm";
import RoleSelector from "./RoleSelector";
import AdminForm from "./AdminForm";
import api from "./api/auth";
import "./index.css";

const App = () => {
  const [selectedRole, setSelectedRole] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setError("");
    setSuccess("");
  };

  const handleBack = () => {
    setSelectedRole(null);
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (formData, validationError) => {
    if (validationError) return setError(validationError);
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      if (selectedRole === "user") {
        if (formData.tab === "register") {
          const res = await api.userRegister(formData);
          setSuccess(res.message);
        } else {
          const res = await api.userLogin(formData);
          // Show dashboard info as a message at the top
          const d = res.dashboard;
          setSuccess(
            `${d.greeting} | Logged in as: ${d.name} (${d.email}) — Role: ${d.role}`,
          );
        }
      } else {
        const res = await api.adminLogin(formData);
        const d = res.dashboard;
        setSuccess(
          `${d.greeting} | ${d.message} | Total users: ${d.stats.totalUsers}`,
        );
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (!selectedRole) {
    return (
      <div className="auth-root">
        <div className="auth-grid-bg" />
        <div className="auth-card" style={{ maxWidth: 600 }}>
          <div className="auth-logo">⬡ NEXAUTH SYSTEM</div>
          <RoleSelector onSelect={handleRoleSelect} />
        </div>
      </div>
    );
  }

  if (selectedRole === "user") {
    return (
      <div className="auth-root">
        <div className="auth-grid-bg" />
        <div className="auth-card">
          <div className="auth-logo">⬡ NEXAUTH SYSTEM</div>
          <UserForm
            onSubmit={handleSubmit}
            onBack={handleBack}
            loading={loading}
            error={error}
            success={success}
          />
        </div>
      </div>
    );
  }

  if (selectedRole === "admin") {
    return (
      <div className="auth-root admin-mode">
        <div className="auth-grid-bg" />
        <div className="auth-card">
          <div className="auth-logo">⬡ NEXAUTH SYSTEM</div>
          <AdminForm
            onSubmit={handleSubmit}
            onBack={handleBack}
            loading={loading}
            error={error}
            success={success}
          />
        </div>
      </div>
    );
  }
};

export default App;
