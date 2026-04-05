import React from "react";
import { useApp } from "../context/AppContext";
import { formatCurrency, getSummary } from "../utils/helpers";

function SummaryCard({ label, value, icon, color, sub }) {
  return (
    <div className={`summary-card summary-card--${color}`}>
      <div className="summary-card__icon">{icon}</div>
      <div className="summary-card__body">
        <span className="summary-card__label">{label}</span>
        <span className="summary-card__value">{formatCurrency(value)}</span>
        {sub && <span className="summary-card__sub">{sub}</span>}
      </div>
    </div>
  );
}

export default function SummaryCards() {
  const { state } = useApp();
  const { income, expenses, balance } = getSummary(state.transactions);
  const savingsRate = income > 0 ? Math.round(((income - expenses) / income) * 100) : 0;

  return (
    <div className="summary-grid">
      <SummaryCard
        label="Total Balance"
        value={balance}
        icon="💰"
        color="blue"
        sub={`Savings rate: ${savingsRate}%`}
      />
      <SummaryCard
        label="Total Income"
        value={income}
        icon="📈"
        color="green"
        sub="All sources"
      />
      <SummaryCard
        label="Total Expenses"
        value={expenses}
        icon="📉"
        color="red"
        sub="All categories"
      />
      <SummaryCard
        label="Net Savings"
        value={income - expenses}
        icon="🏦"
        color="purple"
        sub={balance >= 0 ? "You're on track!" : "Overspent!"}
      />
    </div>
  );
}
