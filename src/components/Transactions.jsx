import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { formatCurrency, formatDate, applyFilters } from "../utils/helpers";
import { CATEGORIES, CATEGORY_COLORS } from "../data/mockData";
import TransactionModal from "./TransactionModal";

export default function Transactions() {
  const { state, dispatch } = useApp();
  const [modal, setModal] = useState(null); // null | "add" | transaction object
  const isAdmin = state.role === "admin";

  const filtered = applyFilters(state.transactions, state.filters, state.sortBy);

  function exportCSV() {
    const headers = "Date,Description,Category,Type,Amount\n";
    const rows = filtered
      .map((t) => `${t.date},${t.description},${t.category},${t.type},${t.amount}`)
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
  }

  return (
    <div className="transactions-page">
      <div className="transactions-header">
        <div>
          <h2 className="section-title">Transactions</h2>
          <p className="section-sub">{filtered.length} records found</p>
        </div>
        <div className="transactions-actions">
          <button className="btn btn--ghost" onClick={exportCSV}>⬇ Export CSV</button>
          {isAdmin && (
            <button className="btn btn--primary" onClick={() => setModal("add")}>
              + Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <input
          className="form-input filter-search"
          placeholder="🔍 Search transactions..."
          value={state.filters.search}
          onChange={(e) => dispatch({ type: "SET_FILTER", payload: { search: e.target.value } })}
        />
        <select
          className="form-input"
          value={state.filters.type}
          onChange={(e) => dispatch({ type: "SET_FILTER", payload: { type: e.target.value } })}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select
          className="form-input"
          value={state.filters.category}
          onChange={(e) => dispatch({ type: "SET_FILTER", payload: { category: e.target.value } })}
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select
          className="form-input"
          value={state.sortBy}
          onChange={(e) => dispatch({ type: "SET_SORT", payload: e.target.value })}
        >
          <option value="date_desc">Date ↓</option>
          <option value="date_asc">Date ↑</option>
          <option value="amount_desc">Amount ↓</option>
          <option value="amount_asc">Amount ↑</option>
        </select>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon">🔍</div>
          <p>No transactions found. Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="txn-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th>Amount</th>
                {isAdmin && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id} className="txn-row">
                  <td className="txn-date">{formatDate(t.date)}</td>
                  <td className="txn-desc">{t.description}</td>
                  <td>
                    <span
                      className="category-badge"
                      style={{ background: CATEGORY_COLORS[t.category] + "22", color: CATEGORY_COLORS[t.category] }}
                    >
                      {t.category}
                    </span>
                  </td>
                  <td>
                    <span className={`type-badge type-badge--${t.type}`}>
                      {t.type === "income" ? "↑ Income" : "↓ Expense"}
                    </span>
                  </td>
                  <td className={`txn-amount txn-amount--${t.type}`}>
                    {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                  </td>
                  {isAdmin && (
                    <td className="txn-actions">
                      <button className="icon-btn" onClick={() => setModal(t)}>✏️</button>
                      <button
                        className="icon-btn icon-btn--danger"
                        onClick={() => dispatch({ type: "DELETE_TRANSACTION", payload: t.id })}
                      >🗑️</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <TransactionModal
          transaction={modal === "add" ? null : modal}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
