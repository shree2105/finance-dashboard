import React, { useState } from "react";
import { formatCurrency } from "../../utils/helpers";
import { CATEGORIES } from "../../data/transactions";

export default function WhatIfSimulator({ transactions }) {
  const [category, setCategory] = useState("Food & Dining");
  const [cutPercent, setCutPercent] = useState(20);

  const categoryTotal = transactions
    .filter((t) => t.type === "expense" && t.category === category)
    .reduce((s, t) => s + t.amount, 0);

  const savings = (categoryTotal * cutPercent) / 100;
  const annualSavings = savings * 4; // rough annualize from 3 months

  return (
    <div className="chart-card whatif-card">
      <h2 className="chart-title">💡 What-If Simulator</h2>
      <p className="whatif-desc">See how much you'd save by cutting back on a category.</p>

      <div className="whatif-controls">
        <div className="form-group">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.filter((c) => c !== "Salary" && c !== "Freelance" && c !== "Investment").map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Cut by: <strong>{cutPercent}%</strong></label>
          <input
            type="range" min="5" max="100" step="5"
            value={cutPercent}
            onChange={(e) => setCutPercent(Number(e.target.value))}
            className="range-input"
          />
        </div>
      </div>

      <div className="whatif-result">
        <div className="whatif-stat">
          <span>Current spend</span>
          <strong>{formatCurrency(categoryTotal)}</strong>
        </div>
        <div className="whatif-arrow">→</div>
        <div className="whatif-stat whatif-stat--savings">
          <span>You'd save</span>
          <strong className="savings-amount">{formatCurrency(savings)}</strong>
        </div>
      </div>

      <div className="whatif-annual">
        Projected annual savings: <strong>{formatCurrency(annualSavings)}</strong> 🎯
      </div>
    </div>
  );
}
