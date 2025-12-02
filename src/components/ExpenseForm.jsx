import React, { useState } from "react";
import { formatDateForInput } from "../utils/DateUtils";

/**
 * ExpenseForm
 * @prop {Function} onAdd
 * @prop {Array<string>} categories
 */

export default function ExpenseForm({ onAdd, categories }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(categories[0] || "Other");
  const [date, setDate] = useState(formatDateForInput(new Date()));

  const handleSubmit = (e) => {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (Number.isNaN(amt) || amt <= 0) return alert("Enter a valid amount");
    const expense = { amount: amt, category, date: new Date(date) };
    onAdd(expense);
    setAmount("");
    setCategory(categories[0] || "Other");
    setDate(formatDateForInput(new Date()));
  };

  return (
    <form className="card" onSubmit={handleSubmit} aria-label="expense-form">
      <h3>Add Expense</h3>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          marginTop: 8,
        }}
      >
        <div className="form-row">
          <label>Amount</label>
          <input
            aria-label="amount"
            type="number"
            step="0.01"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="e.g. 250.00"
            required
          />
        </div>

        <div className="form-row">
          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          <button type="submit">Add</button>
          <button
            type="button"
            className="button-ghost"
            onClick={() => {
              setAmount("");
              setCategory(categories[0] || "Other");
              setDate(formatDateForInput(new Date()));
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </form>
  );
}
