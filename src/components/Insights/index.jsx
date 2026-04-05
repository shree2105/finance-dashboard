import React from "react";
import { useApp } from "../../context/AppContext";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell
} from "recharts";
import { computeSummary, getMonthlyData, getCategoryData, formatCurrency } from "../../utils/helpers";
import { CATEGORY_COLORS } from "../../data/transactions";
import { TrendingUp, TrendingDown, Award, AlertCircle } from "lucide-react";
import WhatIfSimulator from "./WhatIfSimulator";

function InsightCard({ icon: Icon, title, value, subtitle, color }) {
  return (
    <div className="insight-card">
      <div className="insight-card__icon" style={{ background: color + "20", color }}>
        <Icon size={20} />
      </div>
      <div className="insight-card__body">
        <p className="insight-card__title">{title}</p>
        <p className="insight-card__value">{value}</p>
        {subtitle && <p className="insight-card__sub">{subtitle}</p>}
      </div>
    </div>
  );
}

export default function Insights() {
  const { state } = useApp();
  const { income, expenses, balance } = computeSummary(state.transactions);
  const monthly = getMonthlyData(state.transactions);
  const categories = getCategoryData(state.transactions);
  const topCategory = categories[0];
  const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;

  const lastTwo = monthly.slice(-2);
  const monthlyChange = lastTwo.length === 2
    ? lastTwo[1].expenses - lastTwo[0].expenses : null;

  return (
    <div className="insights-page">
      <div className="page-header">
        <h1 className="page-title">Insights</h1>
        <p className="page-subtitle">Understand your financial patterns</p>
      </div>

      <div className="insights-grid">
        {topCategory && (
          <InsightCard icon={AlertCircle} title="Highest Spending Category"
            value={topCategory.name} subtitle={`${formatCurrency(topCategory.value)} total spent`} color="#f97316" />
        )}
        <InsightCard icon={TrendingUp} title="Savings Rate"
          value={`${savingsRate.toFixed(1)}%`} subtitle="Of total income saved" color="#10b981" />
        <InsightCard icon={Award} title="Net Balance"
          value={formatCurrency(balance)} subtitle="Income minus expenses" color="#6366f1" />
        {monthlyChange !== null && (
          <InsightCard
            icon={monthlyChange > 0 ? TrendingUp : TrendingDown}
            title="Monthly Expense Change"
            value={`${monthlyChange > 0 ? "+" : ""}${formatCurrency(monthlyChange)}`}
            subtitle="vs previous month"
            color={monthlyChange > 0 ? "#ef4444" : "#10b981"}
          />
        )}
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h2 className="chart-title">Monthly Income vs Expenses</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={monthly} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--text-muted)" }} />
              <YAxis tick={{ fontSize: 12, fill: "var(--text-muted)" }} tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`} />
              <Tooltip formatter={(v) => formatCurrency(v)} />
              <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} name="Income" />
              <Bar dataKey="expenses" fill="#ef4444" radius={[4, 4, 0, 0]} name="Expenses" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h2 className="chart-title">Top Spending Categories</h2>
          {categories.length === 0 ? (
            <div className="empty-state">No expense data</div>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={categories.slice(0, 6)} layout="vertical"
                margin={{ top: 5, right: 20, left: 80, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis type="number" tick={{ fontSize: 12, fill: "var(--text-muted)" }} tickFormatter={(v) => `$${v}`} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: "var(--text-muted)" }} />
                <Tooltip formatter={(v) => formatCurrency(v)} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} name="Spent">
                  {categories.slice(0, 6).map((entry) => (
                    <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || "#94a3b8"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <WhatIfSimulator transactions={state.transactions} />
      </div>
    </div>
  );
}
