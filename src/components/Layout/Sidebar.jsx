import React from "react";
import { useApp } from "../../context/AppContext";
import {
  LayoutDashboard, ArrowLeftRight, Lightbulb,
  Moon, Sun, ChevronDown, Shield, Eye
} from "lucide-react";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "transactions", label: "Transactions", icon: ArrowLeftRight },
  { id: "insights", label: "Insights", icon: Lightbulb },
];

export default function Sidebar() {
  const { state, dispatch } = useApp();

  return (
    <aside className={`sidebar ${state.darkMode ? "dark" : ""}`}>
      <div className="sidebar-logo">
        <span className="logo-icon">◈</span>
        <span className="logo-text">Finwise</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={`nav-item ${state.activeTab === id ? "active" : ""}`}
            onClick={() => dispatch({ type: "SET_TAB", payload: id })}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="role-selector">
          <label className="role-label">
            {state.role === "admin" ? <Shield size={14} /> : <Eye size={14} />}
            Role
          </label>
          <div className="select-wrapper">
            <select
              value={state.role}
              onChange={(e) => dispatch({ type: "SET_ROLE", payload: e.target.value })}
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
            <ChevronDown size={12} />
          </div>
        </div>

        <button
          className="dark-toggle"
          onClick={() => dispatch({ type: "TOGGLE_DARK" })}
          title="Toggle dark mode"
        >
          {state.darkMode ? <Sun size={16} /> : <Moon size={16} />}
          <span>{state.darkMode ? "Light Mode" : "Dark Mode"}</span>
        </button>
      </div>
    </aside>
  );
}
