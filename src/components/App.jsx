import { useState, useEffect } from "react";
import "../styles/dashboard.css";
import { useFinance }            from "../hooks/useFinance";
import Header                    from "./Header";
import SummaryCards              from "./SummaryCards";
import MonthlyChart              from "./MonthlyChart";
import ExpensePieChart           from "./ExpensePieChart";
import DailyExpensesChart        from "./DailyExpensesChart";
import TransactionList           from "./TransactionList";
import BudgetAlerts              from "./BudgetAlerts";
import Analytics                 from "./Analytics";
import AddTransactionModal       from "./AddTransactionModal";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showModal, setShowModal] = useState(false);
  const [animIn,    setAnimIn]    = useState(false);

  useEffect(() => { setTimeout(() => setAnimIn(true), 100); }, []);

  const finance = useFinance();
  const {
    transactions, form, setForm, alerts,
    totalIncome, totalExpense, balance, savings,
    categoryExpenses, pieData, dailyData,
    addTransaction, deleteTransaction,
  } = finance;

  const handleAdd = () => {
    const ok = addTransaction();
    if (ok) setShowModal(false);
  };

  return (
    <div className="app">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} onAdd={() => setShowModal(true)} />

      <main className={`content ${animIn ? "visible" : ""}`}>

        {activeTab === "dashboard" && (
          <>
            <SummaryCards balance={balance} totalIncome={totalIncome} totalExpense={totalExpense} savings={savings} />
            <div className="grid-2">
              <MonthlyChart />
              <ExpensePieChart pieData={pieData} />
            </div>
            <DailyExpensesChart dailyData={dailyData} />
            <div className="grid-2">
              <div className="card">
                <div className="section-title">🕐 Recent Transactions</div>
                <TransactionList transactions={transactions} limit={5} />
              </div>
              <BudgetAlerts alerts={alerts} transactions={transactions} />
            </div>
          </>
        )}

        {activeTab === "transactions" && (
          <div className="card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div className="section-title" style={{ marginBottom: 0 }}>💳 All Transactions</div>
              <span style={{ fontSize: 12, color: "#666" }}>{transactions.length} records</span>
            </div>
            <TransactionList transactions={transactions} onDelete={deleteTransaction} />
          </div>
        )}

        {activeTab === "analytics" && (
          <Analytics pieData={pieData} categoryExpenses={categoryExpenses} totalExpense={totalExpense} />
        )}
      </main>

      {showModal && (
        <AddTransactionModal form={form} setForm={setForm} onAdd={handleAdd} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}