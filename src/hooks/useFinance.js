import { useState, useEffect } from "react";
import { INITIAL_TRANSACTIONS, BUDGETS } from "../constants/data";

export function useFinance() {
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [form, setForm] = useState({
    type: "expense",
    category: "Food",
    description: "",
    amount: "",
    date: new Date().toISOString().split("T")[0],
  });
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const newAlerts = [];
    BUDGETS.forEach(({ category, limit }) => {
      const spent = transactions
        .filter(t => t.type === "expense" && t.category === category)
        .reduce((sum, t) => sum + t.amount, 0);
      const pct = (spent / limit) * 100;
      if (pct >= 90) newAlerts.push({ category, spent, limit, pct: Math.round(pct), level: "critical" });
      else if (pct >= 70) newAlerts.push({ category, spent, limit, pct: Math.round(pct), level: "warning" });
    });
    setAlerts(newAlerts);
  }, [transactions]);

  const totalIncome  = transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance      = totalIncome - totalExpense;
  const savings      = totalIncome > 0 ? Math.round((balance / totalIncome) * 100) : 0;

  const categoryExpenses = {};
  transactions.filter(t => t.type === "expense").forEach(t => {
    categoryExpenses[t.category] = (categoryExpenses[t.category] || 0) + t.amount;
  });
  const pieData = Object.entries(categoryExpenses).map(([name, value]) => ({ name, value }));

  const dailyMap = {};
  transactions.filter(t => t.type === "expense").forEach(t => {
    dailyMap[t.date] = (dailyMap[t.date] || 0) + t.amount;
  });
  const dailyData = Object.entries(dailyMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, amount]) => ({
      date,
      label: new Date(date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }),
      amount,
    }));

  const addTransaction = () => {
    if (!form.description || !form.amount) return false;
    const newT = { ...form, id: Date.now(), amount: parseInt(form.amount) };
    setTransactions(prev => [newT, ...prev]);
    setForm({
      type: "expense",
      category: "Food",
      description: "",
      amount: "",
      date: new Date().toISOString().split("T")[0],
    });
    return true;
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  return {
    transactions, form, setForm, alerts,
    totalIncome, totalExpense, balance, savings,
    categoryExpenses, pieData, dailyData,
    addTransaction, deleteTransaction,
  };
}