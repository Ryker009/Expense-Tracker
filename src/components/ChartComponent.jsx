import React, { useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function ChartComponent({ expenses, categories }) {
  const data = useMemo(() => {
    const totals = {};
    categories.forEach((c) => (totals[c] = 0));

    expenses.forEach((e) => {
      totals[e.category] += Number(e.amount);
    });

    return categories.map((c) => ({
      name: c,
      value: totals[c] || 0,
    }));
  }, [expenses, categories]);

  const COLORS = ["#2563eb", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6", "#14b8a6"];

  return (
    <div className="card">
      <h3>Expense Breakdown</h3>

      <div style={{ width: "100%", height: 290, marginTop: 12 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label
            >
              {data.map((entry, index) => (
                <Cell key={`slice-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
