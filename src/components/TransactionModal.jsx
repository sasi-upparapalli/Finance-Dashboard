import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { CATEGORIES } from "../data/mockData";
import { generateId } from "../utils/helpers";

export default function TransactionModal({ transaction, onClose }) {
  const { dispatch } = useApp();
  const isEdit = !!transaction;

  const [form, setForm] = useState({
    date: transaction?.date || new Date().toISOString().slice(0, 10),
    description: transaction?.description || "",
    amount: transaction?.amount || "",
    category: transaction?.category || CATEGORIES[0],
    type: transaction?.type || "expense",
  });

  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.description.trim()) e.description = "Required";
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) e.amount = "Enter a valid amount";
    if (!form.date) e.date = "Required";
    return e;
  }

  function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }

    const payload = {
      ...form,
      amount: Number(form.amount),
      id: isEdit ? transaction.id : generateId(),
    };

    dispatch({ type: isEdit ? "EDIT_TRANSACTION" : "ADD_TRANSACTION", payload });
    onClose();
  }

  function set(key, val) {
    setForm((f) => ({ ...f, [key]: val }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  useEffect(() => {
    const handleKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal__header">
          <h2>{isEdit ? "Edit Transaction" : "Add Transaction"}</h2>
          <button className="modal__close" onClick={onClose}>✕</button>
        </div>

        <div className="modal__body">
          <div className="form-row">
            <label>Type</label>
            <div className="type-toggle">
              <button
                className={`type-btn ${form.type === "income" ? "active-income" : ""}`}
                onClick={() => set("type", "income")}
              >📈 Income</button>
              <button
                className={`type-btn ${form.type === "expense" ? "active-expense" : ""}`}
                onClick={() => set("type", "expense")}
              >📉 Expense</button>
            </div>
          </div>

          <div className="form-row">
            <label>Description</label>
            <input
              className={`form-input ${errors.description ? "error" : ""}`}
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="e.g. Salary Credit"
            />
            {errors.description && <span className="form-error">{errors.description}</span>}
          </div>

          <div className="form-row">
            <label>Amount (₹)</label>
            <input
              className={`form-input ${errors.amount ? "error" : ""}`}
              type="number"
              value={form.amount}
              onChange={(e) => set("amount", e.target.value)}
              placeholder="0"
            />
            {errors.amount && <span className="form-error">{errors.amount}</span>}
          </div>

          <div className="form-row">
            <label>Date</label>
            <input
              className={`form-input ${errors.date ? "error" : ""}`}
              type="date"
              value={form.date}
              onChange={(e) => set("date", e.target.value)}
            />
          </div>

          <div className="form-row">
            <label>Category</label>
            <select
              className="form-input"
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="modal__footer">
          <button className="btn btn--ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn--primary" onClick={handleSubmit}>
            {isEdit ? "Save Changes" : "Add Transaction"}
          </button>
        </div>
      </div>
    </div>
  );
}
