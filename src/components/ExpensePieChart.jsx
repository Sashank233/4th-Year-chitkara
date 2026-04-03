import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { COLORS, TOOLTIP_STYLE } from "../constants/data";

export default function ExpensePieChart({ pieData }) {
  return (
    <div className="card">
      <div className="section-title">🥧 Expense Breakdown</div>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
            {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip contentStyle={TOOLTIP_STYLE} formatter={v => `₹${v.toLocaleString()}`} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12, color: "#888" }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}