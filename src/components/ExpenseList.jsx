import React, { useMemo, useState } from "react";
import { formatDateForDisplay } from "../utils/DateUtils";

export default function ExpenseList({ expenses, onDelete, categories }) {
  const [filterCategory, setFilterCategory] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const filtered = useMemo(() => {
    return expenses.filter((e) => {
      if (filterCategory !== "All" && e.category !== filterCategory)
        return false;
      if (fromDate) {
        const f = new Date(fromDate);
        if (e.date < f) return false;
      }
      if (toDate) {
        const t = new Date(toDate);
        t.setHours(23, 59, 59, 999);
        if (e.date > t) return false;
      }
      return true;
    });
  }, [expenses, filterCategory, fromDate, toDate]);

  return (
    <div className="card" aria-label="expense-list">
      <h3>Expenses</h3>

      <div className="filter-row">
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="All">All</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <label className="small">From</label>
        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />
        <label className="small">To</label>
        <input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />
      </div>

      <div className="expense-list">
        {filtered.length === 0 ? (
          <div className="empty">No expenses match the filters.</div>
        ) : (
          filtered.map((e) => (
            <div key={e.id} className="expense-item">
              <div>
                <div style={{ fontWeight: 600 }}>{e.category}</div>
                <div className="small">{formatDateForDisplay(e.date)}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 700 }}>
                  ₹{Number(e.amount).toFixed(2)}
                </div>
                <div style={{ marginTop: 6 }}>
                  <button
                    className="button-ghost"
                    onClick={() => {
                      if (confirm("Delete this expense?")) onDelete(e.id);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
