# 💹 Finance Dashboard

A clean, interactive finance dashboard built with React. Tracks income, expenses, and spending patterns with role-based UI and data persistence.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm start
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Recharts | Charts & visualizations |
| Context API + useReducer | State management |
| localStorage | Data persistence |
| Google Fonts (Syne + DM Sans) | Typography |
| CSS Variables | Theming (dark/light) |

---

## ✨ Features

### Dashboard Overview
- 4 summary cards: Total Balance, Income, Expenses, Net Savings
- Balance Trend area chart (month-over-month)
- Income vs Expenses bar chart
- Spending Breakdown pie chart (by category)
- Recent transactions list

### Transactions
- Full transaction table with date, description, category, type, amount
- Filter by type (income/expense), category, and search text
- Sort by date (asc/desc) or amount (asc/desc)
- Export to CSV
- Add / Edit / Delete transactions (Admin only)

### Insights
- Top spending category
- Savings rate with benchmark indicator
- Average monthly expense
- Last month expense change %
- Full category breakdown with visual bars
- Month-by-month comparison table

### Role-Based UI
- **Viewer**: Read-only access — no add/edit/delete controls shown
- **Admin**: Full CRUD access via modal form
- Switch roles via sidebar dropdown

### Other
- Dark / Light mode toggle
- Fully responsive (desktop, tablet, mobile)
- Data persisted in localStorage (survives page refresh)
- Empty state handling

---

## 🗂 Project Structure

```
src/
├── components/
│   ├── Dashboard.jsx       # Main overview page
│   ├── Transactions.jsx    # Transactions list + filters
│   ├── Insights.jsx        # Insights & analysis page
│   ├── Charts.jsx          # Recharts visualizations
│   ├── SummaryCards.jsx    # KPI summary cards
│   ├── Sidebar.jsx         # Nav + role + theme controls
│   └── TransactionModal.jsx # Add/Edit form modal
├── context/
│   └── AppContext.js       # Global state (Context + useReducer)
├── data/
│   └── mockData.js         # Static sample transactions
├── utils/
│   └── helpers.js          # Formatting, filtering, aggregation
├── App.js
├── App.css
└── index.js
```

---

## 🎨 Design Decisions

- **Syne** typeface for headings — geometric and distinctive
- **DM Sans** for body — highly legible
- Deep navy dark mode with indigo accent (#6366f1)
- Cards use subtle borders and hover lift animations
- Color-coded categories with matching badges throughout
- Responsive grid collapses gracefully on small screens
