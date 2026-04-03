import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { COLORS, MONTHLY_DATA, CATEGORY_ICONS, TOOLTIP_STYLE } from "../constants/data";

export default function Analytics({ pieData, categoryExpenses, totalExpense }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="card">
        <div className="section-title">📊 Monthly Overview — Income vs Expense</div>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={MONTHLY_DATA} barGap={8}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="month" tick={{ fill: "#666", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#666", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
            <Tooltip contentStyle={TOOLTIP_STYLE} formatter={v => `₹${v.toLocaleString()}`} />
            <Legend iconType="circle" wrapperStyle={{ color: "#888", fontSize: 12 }} />
            <Bar dataKey="income"  fill="#7B61FF" name="Income"  radius={[6, 6, 0, 0]} />
            <Bar dataKey="expense" fill="#E05C97" name="Expense" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="grid-2-equal">
        <div className="card">
          <div className="section-title">🥧 Category Distribution</div>
          <ResponsiveContainer width="100%" height={230}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={TOOLTIP_STYLE} formatter={v => `₹${v.toLocaleString()}`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="section-title">📋 Category Summary</div>
          {Object.entries(categoryExpenses).map(([cat, val], i) => (
            <div key={cat} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", fontSize: 14 }}>
              <span>{CATEGORY_ICONS[cat]} {cat}</span>
              <span style={{ color: COLORS[i % COLORS.length], fontWeight: 700 }}>₹{val.toLocaleString()}</span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", fontSize: 14, fontWeight: 700 }}>
            <span style={{ color: "#ccc" }}>Total Spent</span>
            <span style={{ color: "#E05C97" }}>₹{totalExpense.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}