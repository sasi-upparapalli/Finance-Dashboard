import React from "react";
import { useApp } from "../context/AppContext";
import { getCategoryBreakdown, getMonthlyData, formatCurrency, getSummary } from "../utils/helpers";
import { CATEGORY_COLORS } from "../data/mockData";

function InsightCard({ icon, title, value, sub, color }) {
  return (
    <div className="insight-card" style={{ borderColor: color + "44" }}>
      <div className="insight-card__icon" style={{ background: color + "22", color }}>{icon}</div>
      <div>
        <p className="insight-card__title">{title}</p>
        <p className="insight-card__value">{value}</p>
        {sub && <p className="insight-card__sub">{sub}</p>}
      </div>
    </div>
  );
}

export default function Insights() {
  const { state } = useApp();
  const { income, expenses, balance } = getSummary(state.transactions);
  const categoryBreakdown = getCategoryBreakdown(state.transactions);
  const monthlyData = getMonthlyData(state.transactions);

  const topCategory = categoryBreakdown[0];
  const avgMonthlyExpense = monthlyData.length
    ? Math.round(monthlyData.reduce((s, m) => s + m.expenses, 0) / monthlyData.length)
    : 0;
  const savingsRate = income > 0 ? Math.round((balance / income) * 100) : 0;
  const lastMonth = monthlyData[monthlyData.length - 1];
  const prevMonth = monthlyData[monthlyData.length - 2];
  const expenseChange = prevMonth
    ? Math.round(((lastMonth?.expenses - prevMonth?.expenses) / prevMonth?.expenses) * 100)
    : 0;

  return (
    <div className="insights-page">
      <h2 className="section-title">Financial Insights</h2>
      <p className="section-sub">Key observations from your financial data</p>

      <div className="insights-grid">
        <InsightCard
          icon="🔥"
          title="Top Spending Category"
          value={topCategory?.name || "N/A"}
          sub={topCategory ? formatCurrency(topCategory.value) + " total spent" : ""}
          color={CATEGORY_COLORS[topCategory?.name] || "#f97316"}
        />
        <InsightCard
          icon="📊"
          title="Savings Rate"
          value={`${savingsRate}%`}
          sub={savingsRate >= 20 ? "Great! Above the 20% benchmark" : "Try to save more each month"}
          color={savingsRate >= 20 ? "#22c55e" : "#f59e0b"}
        />
        <InsightCard
          icon="📅"
          title="Avg Monthly Expense"
          value={formatCurrency(avgMonthlyExpense)}
          sub="Based on all recorded months"
          color="#6366f1"
        />
        <InsightCard
          icon="📈"
          title="Last Month Expense Change"
          value={prevMonth ? `${expenseChange > 0 ? "+" : ""}${expenseChange}%` : "N/A"}
          sub={prevMonth
            ? `vs ${prevMonth.label}: ${formatCurrency(prevMonth.expenses)}`
            : "Not enough data"}
          color={expenseChange <= 0 ? "#22c55e" : "#ef4444"}
        />
      </div>

      {/* Category breakdown table */}
      <div className="chart-card" style={{ marginTop: "1.5rem" }}>
        <h3 className="chart-card__title">Spending by Category</h3>
        <div className="breakdown-list">
          {categoryBreakdown.map((cat) => {
            const pct = Math.round((cat.value / expenses) * 100);
            return (
              <div key={cat.name} className="breakdown-row">
                <div className="breakdown-row__label">
                  <span
                    className="breakdown-dot"
                    style={{ background: CATEGORY_COLORS[cat.name] || "#94a3b8" }}
                  />
                  <span>{cat.name}</span>
                </div>
                <div className="breakdown-row__bar-wrap">
                  <div
                    className="breakdown-row__bar"
                    style={{
                      width: `${pct}%`,
                      background: CATEGORY_COLORS[cat.name] || "#94a3b8",
                    }}
                  />
                </div>
                <span className="breakdown-row__pct">{pct}%</span>
                <span className="breakdown-row__amount">{formatCurrency(cat.value)}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Monthly comparison */}
      <div className="chart-card" style={{ marginTop: "1.5rem" }}>
        <h3 className="chart-card__title">Monthly Comparison</h3>
        <div className="monthly-table">
          <table className="txn-table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Income</th>
                <th>Expenses</th>
                <th>Net Balance</th>
              </tr>
            </thead>
            <tbody>
              {monthlyData.map((m) => (
                <tr key={m.month}>
                  <td>{m.label}</td>
                  <td style={{ color: "#22c55e" }}>{formatCurrency(m.income)}</td>
                  <td style={{ color: "#ef4444" }}>{formatCurrency(m.expenses)}</td>
                  <td style={{ color: m.balance >= 0 ? "#22c55e" : "#ef4444", fontWeight: 600 }}>
                    {m.balance >= 0 ? "+" : ""}{formatCurrency(m.balance)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
