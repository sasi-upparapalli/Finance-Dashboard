export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export function getMonthlyData(transactions) {
  const months = {};
  transactions.forEach((t) => {
    const month = t.date.slice(0, 7);
    if (!months[month]) months[month] = { month, income: 0, expenses: 0 };
    if (t.type === "income") months[month].income += t.amount;
    else months[month].expenses += t.amount;
  });
  return Object.values(months)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((m) => ({
      ...m,
      balance: m.income - m.expenses,
      label: new Date(m.month + "-01").toLocaleDateString("en-IN", { month: "short", year: "2-digit" }),
    }));
}

export function getCategoryBreakdown(transactions) {
  const cats = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      cats[t.category] = (cats[t.category] || 0) + t.amount;
    });
  return Object.entries(cats)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function getSummary(transactions) {
  const income = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  return { income, expenses, balance: income - expenses };
}

export function applyFilters(transactions, filters, sortBy) {
  let result = [...transactions];
  if (filters.type !== "all") result = result.filter((t) => t.type === filters.type);
  if (filters.category !== "all") result = result.filter((t) => t.category === filters.category);
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (t) => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
    );
  }
  switch (sortBy) {
    case "date_desc": return result.sort((a, b) => b.date.localeCompare(a.date));
    case "date_asc": return result.sort((a, b) => a.date.localeCompare(b.date));
    case "amount_desc": return result.sort((a, b) => b.amount - a.amount);
    case "amount_asc": return result.sort((a, b) => a.amount - b.amount);
    default: return result;
  }
}

export function generateId() {
  return Date.now();
}
