import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { CATEGORIES } from "../../data/transactions";
import { applyFilters, formatCurrency, formatDate } from "../../utils/helpers";
import TransactionModal from "./TransactionModal";
import { useToast } from "../Toast";
import { Search, Plus, ArrowUpDown, Pencil, Trash2, Download } from "lucide-react";

export default function Transactions() {
  const { state, dispatch } = useApp();
  const toast = useToast();
  const [showModal, setShowModal] = useState(false);
  const [editTx, setEditTx] = useState(null);

  const filtered = applyFilters(state.transactions, state.filters, state.sortConfig);
  const isAdmin = state.role === "admin";

  function handleSort(key) {
    dispatch({
      type: "SET_SORT",
      payload: {
        key,
        direction: state.sortConfig.key === key && state.sortConfig.direction === "asc" ? "desc" : "asc",
      },
    });
  }

  function handleDelete(id) {
    dispatch({ type: "DELETE_TRANSACTION", payload: id });
    toast("Transaction deleted", "error");
  }

  function exportCSV() {
    const header = ["Date", "Description", "Category", "Type", "Amount"];
    const rows = filtered.map((t) => [t.date, t.description, t.category, t.type, t.amount]);
    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "transactions.csv"; a.click();
    URL.revokeObjectURL(url);
    toast("Exported to CSV!", "success");
  }

  return (
    <div className="transactions-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">{filtered.length} transactions found</p>
        </div>
        <div className="header-actions">
          <button className="btn btn--ghost" onClick={exportCSV}>
            <Download size={16} /> Export
          </button>
          {isAdmin && (
            <button className="btn btn--primary" onClick={() => { setEditTx(null); setShowModal(true); }}>
              <Plus size={16} /> Add Transaction
            </button>
          )}
        </div>
      </div>

      <div className="filters-bar">
        <div className="search-box">
          <Search size={15} />
          <input
            type="text" placeholder="Search transactions..."
            value={state.filters.search}
            onChange={(e) => dispatch({ type: "SET_FILTER", payload: { search: e.target.value } })}
          />
        </div>
        <select value={state.filters.type}
          onChange={(e) => dispatch({ type: "SET_FILTER", payload: { type: e.target.value } })}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={state.filters.category}
          onChange={(e) => dispatch({ type: "SET_FILTER", payload: { category: e.target.value } })}>
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="table-card">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>No transactions match your filters.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="tx-table">
              <thead>
                <tr>
                  <th><span className="sortable" onClick={() => handleSort("date")}>Date <ArrowUpDown size={13} /></span></th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Type</th>
                  <th><span className="sortable" onClick={() => handleSort("amount")}>Amount <ArrowUpDown size={13} /></span></th>
                  {isAdmin && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filtered.map((tx) => (
                  <tr key={tx.id} className={`tx-row tx-row--${tx.category.toLowerCase().replace(/\s+&?\s*/g, "-")}`}>
                    <td className="tx-date">{formatDate(tx.date)}</td>
                    <td className="tx-desc">{tx.description}</td>
                    <td><span className="category-badge">{tx.category}</span></td>
                    <td><span className={`type-badge type-badge--${tx.type}`}>{tx.type}</span></td>
                    <td className={`tx-amount tx-amount--${tx.type}`}>
                      {tx.type === "expense" ? "-" : "+"}{formatCurrency(tx.amount)}
                    </td>
                    {isAdmin && (
                      <td className="tx-actions">
                        <button className="icon-btn" onClick={() => { setEditTx(tx); setShowModal(true); }}>
                          <Pencil size={15} />
                        </button>
                        <button className="icon-btn icon-btn--danger" onClick={() => handleDelete(tx.id)}>
                          <Trash2 size={15} />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <TransactionModal
          transaction={editTx}
          onClose={(saved, isEdit) => {
            setShowModal(false);
            setEditTx(null);
            if (saved) toast(isEdit ? "Transaction updated!" : "Transaction added! 🎉", "success");
          }}
        />
      )}
    </div>
  );
}
