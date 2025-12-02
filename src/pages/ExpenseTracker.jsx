import React, { useEffect, useState } from "react";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import ExpenseSummary from "../components/ExpenseSummary";
import ChartComponent from "../components/ChartComponent";
import ExpenseService from "../services/ExpenseService";
import NavBar from "../components/NavBar";
import "../index.css";

const STORAGE_KEY = "expense_tracker_v1";

export default function App() {
  const defaultCategories = [
    "Food",
    "Transport",
    "Shopping",
    "Bills",
    "Entertainment",
    "Other",
  ];
  const [expenses, setExpenses] = useState(() => ExpenseService.list());

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) setExpenses(ExpenseService.list());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleAdd = (expense) => {
    const added = ExpenseService.add(expense);
    setExpenses((s) => [added, ...s]);
  };

  const handleDelete = (id) => {
    ExpenseService.remove(id);
    setExpenses(ExpenseService.list());
  };

  return (
    <>
      <NavBar />
      <div className="container">
        <div className="header">
          <div>
            <h2 style={{ margin: 0 }}>Expense Tracker</h2>
            <div className="small">
              Track daily expenses and view category summaries
            </div>
          </div>
        </div>

        <div className="grid">
          <div>
            <ExpenseForm onAdd={handleAdd} categories={defaultCategories} />

            <div style={{ height: 14 }} />

            <ExpenseList
              expenses={expenses}
              onDelete={handleDelete}
              categories={defaultCategories}
            />

            <div className="footer">
              <div>
                <button
                  className="button-ghost"
                  onClick={() => {
                    if (!confirm("Clear all expenses?")) return;
                    localStorage.removeItem(STORAGE_KEY);
                    setExpenses([]);
                  }}
                >
                  Clear All
                </button>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <ExpenseSummary
              expenses={expenses}
              categories={defaultCategories}
            />
            <ChartComponent
              expenses={expenses}
              categories={defaultCategories}
            />
          </div>
        </div>
      </div>
    </>
  );
}
