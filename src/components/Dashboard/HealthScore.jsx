import React from "react";
import { formatCurrency } from "../../utils/helpers";

function getHealthScore(income, expenses, savingsRate, topCategoryRatio) {
  let score = 100;
  if (savingsRate < 0) score -= 40;
  else if (savingsRate < 10) score -= 20;
  else if (savingsRate < 20) score -= 10;
  if (topCategoryRatio > 0.5) score -= 15;
  else if (topCategoryRatio > 0.35) score -= 8;
  score = Math.max(0, Math.min(100, score));
  return score;
}

function getMood(score) {
  if (score >= 85) return { emoji: "🌟", label: "Excellent", color: "#10b981" };
  if (score >= 65) return { emoji: "😊", label: "On Track", color: "#6366f1" };
  if (score >= 40) return { emoji: "😐", label: "Fair", color: "#f59e0b" };
  return { emoji: "🔥", label: "Overspending", color: "#ef4444" };
}

export default function HealthScore({ income, expenses, topCategoryAmount }) {
  const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;
  const topCategoryRatio = expenses > 0 ? topCategoryAmount / expenses : 0;
  const score = getHealthScore(income, expenses, savingsRate, topCategoryRatio);
  const mood = getMood(score);

  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="health-card">
      <h2 className="chart-title">Financial Health Score</h2>
      <div className="health-body">
        <div className="health-ring-wrap">
          <svg width="140" height="140" viewBox="0 0 140 140">
            <circle cx="70" cy="70" r="54" fill="none" stroke="var(--border)" strokeWidth="12" />
            <circle
              cx="70" cy="70" r="54" fill="none"
              stroke={mood.color} strokeWidth="12"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              transform="rotate(-90 70 70)"
              style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)" }}
            />
          </svg>
          <div className="health-ring-center">
            <span className="health-emoji">{mood.emoji}</span>
            <span className="health-score" style={{ color: mood.color }}>{score}</span>
          </div>
        </div>
        <div className="health-details">
          <div className="health-label" style={{ color: mood.color }}>{mood.label}</div>
          <div className="health-stat">
            <span>Savings Rate</span>
            <strong style={{ color: savingsRate >= 20 ? "#10b981" : savingsRate >= 0 ? "#f59e0b" : "#ef4444" }}>
              {savingsRate.toFixed(1)}%
            </strong>
          </div>
          <div className="health-stat">
            <span>Total Saved</span>
            <strong>{formatCurrency(Math.max(0, income - expenses))}</strong>
          </div>
          <div className="health-tip">
            {score >= 85 && "🎉 Outstanding! Keep it up."}
            {score >= 65 && score < 85 && "💡 Try saving 20%+ of income."}
            {score >= 40 && score < 65 && "⚠️ Review your top spending category."}
            {score < 40 && "🚨 Expenses exceed income. Time to cut back."}
          </div>
        </div>
      </div>
    </div>
  );
}
