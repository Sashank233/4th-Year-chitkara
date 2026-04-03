import { CATEGORIES, CATEGORY_ICONS } from "../constants/data";

export default function AddTransactionModal({ form, setForm, onAdd, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-title">➕ New Transaction</div>
        <select className="form-select" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
          <option value="expense">💸 Expense</option>
          <option value="income">💰 Income</option>
        </select>
        <select className="form-select" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
          {CATEGORIES.map(c => (
            <option key={c} value={c}>{CATEGORY_ICONS[c]} {c}</option>
          ))}
        </select>
        <input className="form-input" placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        <input className="form-input" type="number" placeholder="Amount (₹)" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
        <input className="form-input" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
        <div className="modal-btns">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-confirm" onClick={onAdd}>Add Transaction</button>
        </div>
      </div>
    </div>
  );
}