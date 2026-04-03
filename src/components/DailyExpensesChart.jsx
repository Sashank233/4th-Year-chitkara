import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TOOLTIP_STYLE } from "../constants/data";

function DailyTooltip({ active, payload, label, dailyData }) {
  if (!active || !payload?.length) return null;
  const entry = dailyData.find(d => d.label === label);
  return (
    <div style={{ ...TOOLTIP_STYLE, padding: "10px 14px" }}>
      <div style={{ fontSize: 12, color: "#F5A623", marginBottom: 4 }}>{entry?.date}</div>
      <div style={{ fontSize: 14, fontWeight: 700, color: "#E05C97" }}>₹{payload[0].value.toLocaleString()}</div>
      <div style={{ fontSize: 11, color: "#666", marginTop: 2 }}>Daily Spend</div>
    </div>
  );
}

export default function DailyExpensesChart({ dailyData }) {
  if (dailyData.length === 0) {
    return (
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="section-title">📅 Daily Expenses</div>
        <div className="empty-state">No expense data yet. Add transactions to see your daily spending.</div>
      </div>
    );
  }

  const maxAmt = Math.max(...dailyData.map(d => d.amount));
  const minAmt = Math.min(...dailyData.map(d => d.amount));
  const avgAmt = Math.round(dailyData.reduce((s, d) => s + d.amount, 0) / dailyData.length);

  const summaryItems = [
    { label: "Highest Day", value: `₹${maxAmt.toLocaleString()}`, color: "#E05C97" },
    { label: "Lowest Day",  value: `₹${minAmt.toLocaleString()}`, color: "#7B61FF" },
    { label: "Daily Avg",   value: `₹${avgAmt.toLocaleString()}`, color: "#F5A623" },
    { label: "Active Days", value: `${dailyData.length} days`,    color: "#34C8E0" },
  ];

  return (
    <div className="card" style={{ marginBottom: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div className="section-title" style={{ marginBottom: 0 }}>📅 Daily Expenses — March 2026</div>
        <span style={{ fontSize: 12, color: "#556" }}>Each bar = one day's total spend</span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={dailyData} barCategoryGap="30%">
          <defs>
            <linearGradient id="dailyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#E05C97" stopOpacity={1}   />
              <stop offset="100%" stopColor="#7B61FF" stopOpacity={0.7} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis dataKey="label" tick={{ fill: "#667", fontSize: 11 }} axisLine={false} tickLine={false} interval={0} />
          <YAxis tick={{ fill: "#667", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} width={45} />
          <Tooltip content={<DailyTooltip dailyData={dailyData} />} cursor={{ fill: "rgba(245,166,35,0.05)" }} />
          <Bar dataKey="amount" fill="url(#dailyGrad)" radius={[6, 6, 0, 0]} name="Expenses" />
        </BarChart>
      </ResponsiveContainer>
      <div className="daily-summary">
        {summaryItems.map(({ label, value, color }) => (
          <div key={label} className="daily-summary-item">
            <div className="daily-summary-label">{label}</div>
            <div className="daily-summary-value" style={{ color }}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}