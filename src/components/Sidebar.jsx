import React from "react";
import { useApp } from "../context/AppContext";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "🏠" },
  { id: "transactions", label: "Transactions", icon: "💳" },
  { id: "insights", label: "Insights", icon: "📊" },
];

export default function Sidebar() {
  const { state, dispatch } = useApp();

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        {/* <span className="sidebar__logo">💹</span> */}
        <span className="sidebar__name">Finance Dashboard</span>
      </div>

      <nav className="sidebar__nav">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${state.activeTab === item.id ? "nav-item--active" : ""}`}
            onClick={() => dispatch({ type: "SET_TAB", payload: item.id })}
          >
            <span className="nav-item__icon">{item.icon}</span>
            <span className="nav-item__label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar__footer">
        <div className="role-section">
          <p className="role-section__label">Role</p>
          <select
            className="role-select"
            value={state.role}
            onChange={(e) => dispatch({ type: "SET_ROLE", payload: e.target.value })}
          >
            <option value="viewer">👁 Viewer</option>
            <option value="admin">🛡 Admin</option>
          </select>
          <p className="role-hint">
            {state.role === "admin"
              ? "Can add/edit/delete "
              : "👁 Read-only access"}
          </p>
        </div>

        <button
          className="theme-btn"
          onClick={() => dispatch({ type: "TOGGLE_THEME" })}
        >
          {state.theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>
    </aside>
  );
}
