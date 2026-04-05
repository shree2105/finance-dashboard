import React, { createContext, useContext, useReducer, useEffect } from "react";
import { mockTransactions } from "../data/transactions";

const AppContext = createContext();

const initialState = {
  transactions: [],
  role: "viewer",
  darkMode: false,
  filters: { type: "all", category: "all", search: "" },
  sortConfig: { key: "date", direction: "desc" },
  activeTab: "dashboard",
};

function reducer(state, action) {
  switch (action.type) {
    case "INIT_TRANSACTIONS":
      return { ...state, transactions: action.payload };
    case "ADD_TRANSACTION":
      const updated = [action.payload, ...state.transactions];
      localStorage.setItem("fd_transactions", JSON.stringify(updated));
      return { ...state, transactions: updated };
    case "EDIT_TRANSACTION":
      const edited = state.transactions.map((t) =>
        t.id === action.payload.id ? action.payload : t
      );
      localStorage.setItem("fd_transactions", JSON.stringify(edited));
      return { ...state, transactions: edited };
    case "DELETE_TRANSACTION":
      const filtered = state.transactions.filter((t) => t.id !== action.payload);
      localStorage.setItem("fd_transactions", JSON.stringify(filtered));
      return { ...state, transactions: filtered };
    case "SET_ROLE":
      localStorage.setItem("fd_role", action.payload);
      return { ...state, role: action.payload };
    case "TOGGLE_DARK":
      localStorage.setItem("fd_dark", !state.darkMode);
      return { ...state, darkMode: !state.darkMode };
    case "SET_FILTER":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case "SET_SORT":
      return { ...state, sortConfig: action.payload };
    case "SET_TAB":
      return { ...state, activeTab: action.payload };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const saved = localStorage.getItem("fd_transactions");
    const savedRole = localStorage.getItem("fd_role");
    const savedDark = localStorage.getItem("fd_dark");
    dispatch({
      type: "INIT_TRANSACTIONS",
      payload: saved ? JSON.parse(saved) : mockTransactions,
    });
    if (savedRole) dispatch({ type: "SET_ROLE", payload: savedRole });
    if (savedDark === "true") dispatch({ type: "TOGGLE_DARK" });
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
