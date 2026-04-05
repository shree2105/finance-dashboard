import React, { useMemo } from "react";

export default function SpendingHeatmap({ transactions }) {
  const data = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        map[t.date] = (map[t.date] || 0) + t.amount;
      });
    return map;
  }, [transactions]);

  const maxVal = Math.max(...Object.values(data), 1);

  // Build last 12 weeks of days
  const today = new Date();
  const weeks = [];
  const startDate = new Date(today);
  startDate.setDate(startDate.getDate() - 83); // 12 weeks back

  for (let w = 0; w < 12; w++) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + w * 7 + d);
      const key = date.toISOString().split("T")[0];
      week.push({ date: key, amount: data[key] || 0, label: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }) });
    }
    weeks.push(week);
  }

  const days = ["S", "M", "T", "W", "T", "F", "S"];

  function getColor(amount) {
    if (amount === 0) return "var(--surface-2)";
    const ratio = amount / maxVal;
    if (ratio < 0.25) return "#bfdbfe";
    if (ratio < 0.5) return "#60a5fa";
    if (ratio < 0.75) return "#3b82f6";
    return "#1d4ed8";
  }

  return (
    <div className="chart-card heatmap-card">
      <h2 className="chart-title">Daily Spending Heatmap</h2>
      <div className="heatmap-wrap">
        <div className="heatmap-days">
          {days.map((d, i) => <span key={i}>{d}</span>)}
        </div>
        <div className="heatmap-grid">
          {weeks.map((week, wi) => (
            <div key={wi} className="heatmap-week">
              {week.map((day) => (
                <div
                  key={day.date}
                  className="heatmap-cell"
                  style={{ background: getColor(day.amount) }}
                  title={day.amount > 0 ? `${day.label}: $${day.amount.toFixed(2)}` : day.label}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="heatmap-legend">
        <span>Less</span>
        {["var(--surface-2)", "#bfdbfe", "#60a5fa", "#3b82f6", "#1d4ed8"].map((c, i) => (
          <div key={i} className="heatmap-legend-cell" style={{ background: c }} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
