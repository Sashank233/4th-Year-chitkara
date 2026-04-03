import { CATEGORY_ICONS } from "../constants/data";

export default function TransactionList({ transactions, onDelete, limit }) {
  const items = limit ? transactions.slice(0, limit) : transactions;

  return (
    <div className="tx-list">
      {items.map(t => (
        <div key={t.id} className="tx-row">
          <div className="tx-left">
            <div className="tx-icon">{CATEGORY_ICONS[t.category] || "📦"}</div>
            <div>
              <div className="tx-desc">{t.description}</div>
              <div className="tx-meta">{t.category} · {t.date}</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div className={`tx-amount ${t.type}`}>
              {t.type === "income" ? "+" : "-"}₹{t.amount.toLocaleString()}
            </div>
            {onDelete && (
              <button className="delete-btn" onClick={() => onDelete(t.id)}>✕</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}