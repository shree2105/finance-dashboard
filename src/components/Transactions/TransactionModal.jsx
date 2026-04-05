import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { CATEGORIES } from "../../data/transactions";
import { generateId } from "../../utils/helpers";
import { X, Sparkles } from "lucide-react";

const AUTO_CATEGORY_MAP = {
  netflix: "Entertainment", spotify: "Entertainment", youtube: "Entertainment",
  movie: "Entertainment", cinema: "Entertainment", concert: "Entertainment",
  uber: "Transport", taxi: "Transport", bus: "Transport", fuel: "Transport",
  metro: "Transport", train: "Transport", flight: "Transport",
  grocery: "Food & Dining", restaurant: "Food & Dining", coffee: "Food & Dining",
  lunch: "Food & Dining", dinner: "Food & Dining", sushi: "Food & Dining",
  pizza: "Food & Dining", cafe: "Food & Dining",
  amazon: "Shopping", mall: "Shopping", clothing: "Shopping", store: "Shopping",
  electricity: "Utilities", internet: "Utilities", phone: "Utilities",
  water: "Utilities", gas: "Utilities", bill: "Utilities",
  doctor: "Health", pharmacy: "Health", gym: "Health", yoga: "Health",
  hospital: "Health", medicine: "Health",
  salary: "Salary", freelance: "Freelance",
  dividend: "Investment", stock: "Investment", crypto: "Investment",
};

function detectCategory(description) {
  const lower = description.toLowerCase();
  for (const [keyword, category] of Object.entries(AUTO_CATEGORY_MAP)) {
    if (lower.includes(keyword)) return category;
  }
  return null;
}

export default function TransactionModal({ transaction, onClose }) {
  const { dispatch } = useApp();
  const isEdit = !!transaction;

  const [form, setForm] = useState(
    transaction || { description: "", amount: "", category: "Food & Dining", type: "expense", date: new Date().toISOString().split("T")[0] }
  );
  const [errors, setErrors] = useState({});
  const [autoDetected, setAutoDetected] = useState(null);

  function handleDescriptionChange(val) {
    const detected = detectCategory(val);
    const newForm = { ...form, description: val };
    if (detected) {
      newForm.category = detected;
      newForm.type = ["Salary", "Freelance", "Investment"].includes(detected) ? "income" : "expense";
      setAutoDetected(detected);
    } else {
      setAutoDetected(null);
    }
    setForm(newForm);
  }

  function validate() {
    const e = {};
    if (!form.description.trim()) e.description = "Description required";
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) e.amount = "Valid amount required";
    if (!form.date) e.date = "Date required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    const payload = { ...form, amount: parseFloat(form.amount), id: form.id || generateId() };
    dispatch({ type: isEdit ? "EDIT_TRANSACTION" : "ADD_TRANSACTION", payload });
    onClose(true, isEdit);
  }

  return (
    <div className="modal-overlay" onClick={() => onClose(false)}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEdit ? "Edit Transaction" : "Add Transaction"}</h2>
          <button className="modal-close" onClick={() => onClose(false)}><X size={18} /></button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label>Description</label>
            <input
              type="text" value={form.description} placeholder="e.g. Netflix, Grocery Store..."
              onChange={(e) => handleDescriptionChange(e.target.value)}
            />
            {autoDetected && (
              <div className="auto-detect">
                <Sparkles size={12} /> Auto-detected: <strong>{autoDetected}</strong>
              </div>
            )}
            {errors.description && <span className="form-error">{errors.description}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Amount ($)</label>
              <input
                type="number" value={form.amount} placeholder="0.00" min="0" step="0.01"
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
              />
              {errors.amount && <span className="form-error">{errors.amount}</span>}
            </div>
            <div className="form-group">
              <label>Date</label>
              <input
                type="date" value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
              {errors.date && <span className="form-error">{errors.date}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Type</label>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div className="form-group">
              <label>Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn--ghost" onClick={() => onClose(false)}>Cancel</button>
          <button className="btn btn--primary" onClick={handleSubmit}>
            {isEdit ? "Save Changes" : "Add Transaction"}
          </button>
        </div>
      </div>
    </div>
  );
}
