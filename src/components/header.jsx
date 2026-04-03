export default function Header({ activeTab, setActiveTab, onAdd }) {
  const tabs = [
    { id: "dashboard",    label: "🏠 Dashboard"   },
    { id: "transactions", label: "💳 Transactions" },
    { id: "analytics",   label: "📊 Analytics"    },
  ];

  return (
    <div className="header">
      <div className="logo">💰 FinanceIQ</div>
      <nav className="nav">
        {tabs.map(({ id, label }) => (
          <button key={id} className={`nav-btn ${activeTab === id ? "active" : ""}`} onClick={() => setActiveTab(id)}>
            {label}
          </button>
        ))}
      </nav>
      <button className="add-btn" onClick={onAdd}>+ Add Transaction</button>
    </div>
  );
}