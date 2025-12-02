import React, { useMemo } from "react";

export default function ExpenseSummary({ expenses, categories }) {
  const totals = useMemo(() => {
    const map = {};
    categories.forEach((c) => (map[c] = 0));
    expenses.forEach((e) => {
      if (!map[e.category]) map[e.category] = 0;
      map[e.category] += Number(e.amount);
    });
    return map;
  }, [expenses, categories]);

  const grandTotal = Object.values(totals).reduce((a, b) => a + b, 0);

  return (
    <div className="card">
      <h3>Summary</h3>
      <div className="summary-row">
        <div style={{ fontSize: 18, fontWeight: 700 }}>
          Total: ₹{grandTotal.toFixed(2)}
        </div>
        <div>
          {categories.map((c) => (
            <div
              key={c}
              className="cat-row"
              style={{ borderBottom: "1px solid rgba(15,23,36,0.04)" }}
            >
              <div>{c}</div>
              <div style={{ fontWeight: 700 }}>
                ₹{(totals[c] || 0).toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
