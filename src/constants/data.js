export const COLORS = ["#F5A623", "#7B61FF", "#E05C97", "#34C8E0", "#4CAF50"];

export const CATEGORY_ICONS = {
  Food:          "🍱",
  Transport:     "🚌",
  Utilities:     "💡",
  Entertainment: "🎬",
  Healthcare:    "💊",
  Salary:        "💼",
  Freelance:     "💻",
  Other:         "📦",
};

export const CATEGORIES = Object.keys(CATEGORY_ICONS);

export const INITIAL_TRANSACTIONS = [
  { id: 1, type: "expense", category: "Food",          description: "Grocery Store",    amount: 1850,  date: "2026-03-28" },
  { id: 2, type: "income",  category: "Salary",        description: "Monthly Salary",   amount: 45000, date: "2026-03-25" },
  { id: 3, type: "expense", category: "Transport",     description: "Metro Card",       amount: 600,   date: "2026-03-24" },
  { id: 4, type: "expense", category: "Utilities",     description: "Electricity Bill", amount: 1200,  date: "2026-03-22" },
  { id: 5, type: "expense", category: "Entertainment", description: "Netflix",          amount: 499,   date: "2026-03-20" },
  { id: 6, type: "expense", category: "Food",          description: "Restaurant",       amount: 950,   date: "2026-03-18" },
  { id: 7, type: "income",  category: "Freelance",     description: "Project Payment",  amount: 12000, date: "2026-03-15" },
  { id: 8, type: "expense", category: "Healthcare",    description: "Pharmacy",         amount: 340,   date: "2026-03-14" },
];

export const BUDGETS = [
  { category: "Food",          limit: 5000 },
  { category: "Transport",     limit: 2000 },
  { category: "Entertainment", limit: 1000 },
  { category: "Utilities",     limit: 1500 },
  { category: "Healthcare",    limit: 1000 },
];

export const MONTHLY_DATA = [
  { month: "Oct", income: 45000, expense: 18200 },
  { month: "Nov", income: 52000, expense: 21000 },
  { month: "Dec", income: 48000, expense: 25000 },
  { month: "Jan", income: 50000, expense: 17500 },
  { month: "Feb", income: 55000, expense: 19800 },
  { month: "Mar", income: 57000, expense: 5439  },
];

export const TOOLTIP_STYLE = {
  background: "#0d1117",
  border: "1px solid rgba(245,166,35,0.2)",
  borderRadius: 10,
};