import React from 'react'

const RoleSelector = ({ onSelect }) => {   // ← capital S
  return (
    <>
      <h1 className="auth-title">WELCOME BACK</h1>
      <p className="auth-subtitle">Select your access level</p>
      <div className="role-grid">

        <button className="role-btn user-btn" onClick={() => onSelect("user")}>
          <span className="role-icon">🙋</span>
          <span className="role-label">Customer</span>
          <span className="role-desc">Sign in or create account</span>
        </button>

        <button className="role-btn admin-btn" onClick={() => onSelect("admin")}>
          <span className="role-icon">🛡️</span>
          <span className="role-label">Admin</span>
          <span className="role-desc">Restricted — staff only</span>
        </button>

      </div>
    </>
  )
}

export default RoleSelector
