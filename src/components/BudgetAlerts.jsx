import { BUDGETS, CATEGORY_ICONS } from "../constants/data";

function ProgressBar({ pct, level }) {
  return (
    <div className="progress-bar">
      <div className={`progress-fill ${level}`} style={{ width: `${Math.min(pct, 100)}%` }} />
    </div>
  );
}

export default function BudgetAlerts({ alerts, transactions }) {
  return (
    <div className="card">
      <div className="section-title">🚨 Budget Alerts</div>
      {alerts.length === 0 ? (
        <div style={{ color: "#F5A623", fontSize: 14, textAlign: "center", marginTop: 16, marginBottom: 16 }}>
          ✅ All budgets are on track!
        </div>
      ) : (
        alerts.map(({ category, spent, limit, pct, level }) => (
          <div key={category} className={`alert-box ${level}`}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 600 }}>
                <span>{CATEGORY_ICONS[category]} {category}</span>
                <span style={{ color: level === "critical" ? "#E05C97" : "#F5A623" }}>{pct}%</span>
              </div>
              <div style={{ fontSize: 11, color: "#888", marginTop: 3 }}>
                ₹{spent.toLocaleString()} / ₹{limit.toLocaleString()}
              </div>
              <ProgressBar pct={pct} level={level} />
            </div>
          </div>
        ))
      )}
      <div style={{ marginTop: 16 }}>
        <div className="section-title">📊 All Budgets</div>
        {BUDGETS.map(({ category, limit }) => {
          const spent = transactions.filter(t => t.type === "expense" && t.category === category).reduce((s, t) => s + t.amount, 0);
          const pct   = Math.round((spent / limit) * 100);
          const level = pct >= 90 ? "critical" : pct >= 70 ? "warning" : "ok";
          return (
            <div key={category} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#aaa" }}>
                <span>{CATEGORY_ICONS[category]} {category}</span>
                <span>₹{spent} / ₹{limit}</span>
              </div>
              <ProgressBar pct={pct} level={level} />
            </div>
          );
        })}
      </div>
    </div>
  );
}