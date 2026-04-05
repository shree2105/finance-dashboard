import React, { useEffect, useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { ToastProvider } from "./components/Toast";
import Sidebar from "./components/Layout/Sidebar";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import CommandPalette from "./components/CommandPalette";
import Confetti from "./components/Confetti";
import "./styles.css";

function AppContent() {
  const { state, dispatch } = useApp();
  const [cmdOpen, setCmdOpen] = useState(false);
  const [confetti, setConfetti] = useState(0);
  const prevBalance = React.useRef(null);

  useEffect(() => {
    function handleKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // Confetti when balance crosses a round milestone
  useEffect(() => {
    const income = state.transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const expenses = state.transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    const balance = income - expenses;
    const milestones = [10000, 25000, 50000, 100000, 200000];
    if (prevBalance.current !== null) {
      for (const m of milestones) {
        if (prevBalance.current < m && balance >= m) {
          setConfetti((c) => c + 1);
          break;
        }
      }
    }
    prevBalance.current = balance;
  }, [state.transactions]);

  const pages = {
    dashboard: <Dashboard />,
    transactions: <Transactions />,
    insights: <Insights />,
  };

  return (
    <div className={`app-root ${state.darkMode ? "dark" : ""}`}>
      <Confetti trigger={confetti} />
      <Sidebar onOpenCmd={() => setCmdOpen(true)} />
      <main className="main-content">
        {pages[state.activeTab] || <Dashboard />}
      </main>
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
      <div className="cmd-hint">
        Press <kbd>⌘K</kbd> for command palette
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </AppProvider>
  );
}
