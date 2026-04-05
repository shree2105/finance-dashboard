import React, { useEffect, useRef, useState } from "react";
import { useApp } from "../context/AppContext";
import { Search, LayoutDashboard, ArrowLeftRight, Lightbulb, Moon, Sun, Shield, Eye } from "lucide-react";

const COMMANDS = [
  { id: "dashboard", label: "Go to Dashboard", icon: LayoutDashboard, action: (dispatch) => dispatch({ type: "SET_TAB", payload: "dashboard" }) },
  { id: "transactions", label: "Go to Transactions", icon: ArrowLeftRight, action: (dispatch) => dispatch({ type: "SET_TAB", payload: "transactions" }) },
  { id: "insights", label: "Go to Insights", icon: Lightbulb, action: (dispatch) => dispatch({ type: "SET_TAB", payload: "insights" }) },
  { id: "dark", label: "Toggle Dark Mode", icon: Moon, action: (dispatch) => dispatch({ type: "TOGGLE_DARK" }) },
  { id: "admin", label: "Switch to Admin Role", icon: Shield, action: (dispatch) => dispatch({ type: "SET_ROLE", payload: "admin" }) },
  { id: "viewer", label: "Switch to Viewer Role", icon: Eye, action: (dispatch) => dispatch({ type: "SET_ROLE", payload: "viewer" }) },
];

export default function CommandPalette({ open, onClose }) {
  const { dispatch } = useApp();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) { setQuery(""); setSelected(0); setTimeout(() => inputRef.current?.focus(), 50); }
  }, [open]);

  const filtered = COMMANDS.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => { setSelected(0); }, [query]);

  function handleKey(e) {
    if (e.key === "ArrowDown") { e.preventDefault(); setSelected((s) => Math.min(s + 1, filtered.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setSelected((s) => Math.max(s - 1, 0)); }
    if (e.key === "Enter" && filtered[selected]) { filtered[selected].action(dispatch); onClose(); }
    if (e.key === "Escape") onClose();
  }

  if (!open) return null;

  return (
    <div className="cmd-overlay" onClick={onClose}>
      <div className="cmd-palette" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-search">
          <Search size={16} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Type a command..."
          />
          <span className="cmd-esc">ESC</span>
        </div>
        <div className="cmd-results">
          {filtered.length === 0 && <div className="cmd-empty">No commands found</div>}
          {filtered.map((cmd, i) => (
            <button
              key={cmd.id}
              className={`cmd-item ${i === selected ? "cmd-item--active" : ""}`}
              onClick={() => { cmd.action(dispatch); onClose(); }}
              onMouseEnter={() => setSelected(i)}
            >
              <cmd.icon size={16} />
              <span>{cmd.label}</span>
            </button>
          ))}
        </div>
        <div className="cmd-footer">
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span>ESC close</span>
        </div>
      </div>
    </div>
  );
}
