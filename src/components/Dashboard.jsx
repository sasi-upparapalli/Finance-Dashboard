import React from "react";
import SummaryCards from "./SummaryCards";
import { BalanceTrendChart, IncomeExpenseChart, SpendingPieChart } from "./Charts";
import { useApp } from "../context/AppContext";
import { formatCurrency, formatDate } from "../utils/helpers";
import { CATEGORY_COLORS } from "../data/mockData";

export default function Dashboard() {
  const { state } = useApp();
  const recent = [...state.transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h2 className="section-title">Financial Overview</h2>
          <p className="section-sub">Track your income, expenses, and savings at a glance</p>
        </div>
      </div>

      <SummaryCards />

      <div className="charts-grid">
        <BalanceTrendChart />
        <SpendingPieChart />
        <IncomeExpenseChart />
      </div>

      <div className="chart-card recent-txns">
        <h3 className="chart-card__title">Recent Transactions</h3>
        {recent.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">📭</div>
            <p>No transactions yet</p>
          </div>
        ) : (
          <div className="recent-list">
            {recent.map((t) => (
              <div key={t.id} className="recent-item">
                <div className="recent-item__left">
                  <div
                    className="recent-item__icon"
                    style={{ background: CATEGORY_COLORS[t.category] + "22", color: CATEGORY_COLORS[t.category] }}
                  >
                    {t.type === "income" ? "↑" : "↓"}
                  </div>
                  <div>
                    <p className="recent-item__desc">{t.description}</p>
                    <p className="recent-item__meta">{t.category} · {formatDate(t.date)}</p>
                  </div>
                </div>
                <span className={`txn-amount txn-amount--${t.type}`}>
                  {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
