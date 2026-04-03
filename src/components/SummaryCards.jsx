export default function SummaryCards({ balance, totalIncome, totalExpense, savings }) {
  const cards = [
    { label: "Total Balance",  value: `₹${balance.toLocaleString()}`,     color: "#F5A623", sub: "Available funds" },
    { label: "Total Income",   value: `₹${totalIncome.toLocaleString()}`,  color: "#7B61FF", sub: "This month"      },
    { label: "Total Expenses", value: `₹${totalExpense.toLocaleString()}`, color: "#E05C97", sub: "This month"      },
    { label: "Savings Rate",   value: `${savings}%`,                       color: "#34C8E0", sub: "Of income saved" },
  ];

  return (
    <div className="grid-4">
      {cards.map(({ label, value, color, sub }) => (
        <div key={label} className="card">
          <div className="card-label">{label}</div>
          <div className="card-value" style={{ color }}>{value}</div>
          <div className="card-sub">{sub}</div>
        </div>
      ))}
    </div>
  );
}