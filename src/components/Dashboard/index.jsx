import React from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
  AreaChart, Area
} from "recharts";
import { useApp } from "../../context/AppContext";
import { computeSummary, getMonthlyData, getCategoryData, formatCurrency } from "../../utils/helpers";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { CATEGORY_COLORS } from "../../data/transactions";
import { useCountUp } from "../../hooks/useCountUp";
import HealthScore from "./HealthScore";
import SpendingHeatmap from "./SpendingHeatmap";

function AnimatedValue({ value }) {
  const animated = useCountUp(Math.abs(value));
  const sign = value < 0 ? "-" : "";
  const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", minimumFractionDigits: 2,
  }).format(animated);
  return <span>{sign}{formatted}</span>;
}

function Sparkline({ data, color, gradId }) {
  if (!data || data.length === 0) return null;
  return (
    <ResponsiveContainer width="100%" height={40}>
      <AreaChart data={data} margin={{ top: 2, right: 0, left: 0, bottom: 2 }}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2}
          fill={`url(#${gradId})`} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function SummaryCard({ title, value, icon: Icon, type, sparkData, color, gradId }) {
  return (
    <div className={`summary-card summary-card--${type}`}>
      <div className="summary-card__header">
        <span className="summary-card__title">{title}</span>
        <span className="summary-card__icon"><Icon size={20} /></span>
      </div>
      <div className="summary-card__value">
        <AnimatedValue value={value} />
      </div>
      {sparkData && <Sparkline data={sparkData} color={color} gradId={gradId} />}
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="chart-tooltip__label">{label}</p>
        {payload.map((p) => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: {formatCurrency(p.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const { state } = useApp();
  const { income, expenses, balance } = computeSummary(state.transactions);
  const monthly = getMonthlyData(state.transactions);
  const categories = getCategoryData(state.transactions);

  const incomeSparkData = monthly.map((m) => ({ value: m.income }));
  const expenseSparkData = monthly.map((m) => ({ value: m.expenses }));
  const balanceSparkData = monthly.map((m) => ({ value: m.balance }));
  const topCategoryAmount = categories[0]?.value || 0;

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <h1 className="page-title">Overview</h1>
          <p className="page-subtitle">Your financial snapshot at a glance</p>
        </div>
      </div>

      <div className="summary-grid">
        <SummaryCard title="Total Balance" value={balance} icon={Wallet} type="balance"
          sparkData={balanceSparkData} color="#6366f1" gradId="spark-balance" />
        <SummaryCard title="Total Income" value={income} icon={TrendingUp} type="income"
          sparkData={incomeSparkData} color="#10b981" gradId="spark-income" />
        <SummaryCard title="Total Expenses" value={expenses} icon={TrendingDown} type="expense"
          sparkData={expenseSparkData} color="#ef4444" gradId="spark-expense" />
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h2 className="chart-title">Balance Trend</h2>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={monthly} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--text-muted)" }} />
              <YAxis tick={{ fontSize: 12, fill: "var(--text-muted)" }} tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} name="Income" />
              <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} name="Expenses" />
              <Line type="monotone" dataKey="balance" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 4 }} name="Balance" strokeDasharray="5 3" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h2 className="chart-title">Spending by Category</h2>
          {categories.length === 0 ? (
            <div className="empty-state">No expense data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={categories} cx="50%" cy="50%" innerRadius={65} outerRadius={100}
                  paddingAngle={3} dataKey="value" nameKey="name">
                  {categories.map((entry) => (
                    <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || "#94a3b8"} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => formatCurrency(v)} />
                <Legend iconType="circle" iconSize={10} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="charts-grid" style={{ marginTop: 16 }}>
        <HealthScore income={income} expenses={expenses} topCategoryAmount={topCategoryAmount} />
        <SpendingHeatmap transactions={state.transactions} />
      </div>
    </div>
  );
}
