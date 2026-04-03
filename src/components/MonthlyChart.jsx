import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { MONTHLY_DATA, TOOLTIP_STYLE } from "../constants/data";

export default function MonthlyChart() {
  return (
    <div className="card">
      <div className="section-title">📈 Income vs Expense (6 Months)</div>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={MONTHLY_DATA}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#7B61FF" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#7B61FF" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#E05C97" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#E05C97" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="month" tick={{ fill: "#666", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#666", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
          <Tooltip contentStyle={TOOLTIP_STYLE} formatter={v => `₹${v.toLocaleString()}`} />
          <Area type="monotone" dataKey="income"  stroke="#7B61FF" fill="url(#incomeGrad)"  strokeWidth={2} name="Income"  />
          <Area type="monotone" dataKey="expense" stroke="#E05C97" fill="url(#expenseGrad)" strokeWidth={2} name="Expense" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}