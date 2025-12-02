const STORAGE_KEY = "expense_tracker_v1";

const loadExpenses = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return parsed.map((e) => ({ ...e, date: new Date(e.date) }));
  } catch (e) {
    console.error("Failed to load expenses", e);
    return [];
  }
};

const saveExpenses = (expenses) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
};

const generateId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

const ExpenseService = {
  list() {
    return loadExpenses().sort((a, b) => b.date - a.date);
  },
  add(expense) {
    const all = loadExpenses();
    const newExp = { id: generateId(), ...expense };
    const updated = [newExp, ...all];
    saveExpenses(updated);
    return newExp;
  },
  remove(id) {
    const updated = loadExpenses().filter((e) => e.id !== id);
    saveExpenses(updated);
    return true;
  },
};

export default ExpenseService;
