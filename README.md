# Finwise – Finance Dashboard

A clean, interactive finance dashboard built with React. Submitted as part of the Zorvyn frontend internship screening assignment.

## Live Demo

> Run locally using the instructions below.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Context API + useReducer | State management |
| Recharts | Data visualization |
| Lucide React | Icons |
| CSS Variables | Theming (light/dark) |
| LocalStorage | Data persistence |

---

## Getting Started

### Prerequisites
- Node.js v16+
- npm or yarn

### Installation

```bash
# 1. Clone or unzip the project
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Features

### 1. Dashboard Overview
- Summary cards: Total Balance, Income, Expenses
- Line chart showing monthly income vs expenses vs balance trend
- Donut/pie chart showing spending breakdown by category

### 2. Transactions Section
- Full transaction list with date, description, category, type, amount
- Search by description or category
- Filter by type (income/expense) and category
- Sort by date or amount (ascending/descending)
- Export to CSV

### 3. Role-Based UI (RBAC)
- **Viewer** – read-only access, no add/edit/delete buttons shown
- **Admin** – full access: add, edit, delete transactions
- Role switcher in the sidebar (dropdown)
- Role persisted in localStorage

### 4. Insights Section
- Highest spending category
- Savings rate (%)
- Net balance
- Month-over-month expense change
- Bar chart: monthly income vs expenses comparison
- Horizontal bar chart: top spending categories

### 5. State Management
- Global state via Context API + useReducer
- Manages: transactions, role, dark mode, filters, sort config, active tab
- All state changes handled through typed dispatch actions

### 6. UI/UX
- Clean, minimal design with Sora + DM Mono fonts
- Fully responsive (mobile, tablet, desktop)
- Empty state handling across all views
- Smooth animations (cards, modal)
- Dark mode toggle (persisted)

---

## Optional Enhancements Implemented

- ✅ **Dark Mode** – full dark theme with CSS variables
- ✅ **Data Persistence** – transactions, role, and dark mode saved in localStorage
- ✅ **Export CSV** – export filtered transactions as CSV

---

## Project Structure

```
src/
├── components/
│   ├── Dashboard/       # Overview page with charts + summary cards
│   ├── Transactions/    # Transactions table + modal (add/edit)
│   ├── Insights/        # Insights cards + comparison charts
│   └── Layout/          # Sidebar navigation
├── context/
│   └── AppContext.jsx   # Global state with Context + useReducer
├── data/
│   └── transactions.js  # Mock transaction data + category config
├── utils/
│   └── helpers.js       # Pure utility functions (format, filter, compute)
├── App.jsx
├── index.js
└── styles.css           # All styles with CSS variables for theming
```

---

## Design Decisions

- **Context + useReducer** over Redux — sufficient complexity for this scope, less boilerplate
- **CSS Variables** for theming instead of a CSS-in-JS library — zero runtime cost, easy dark mode
- **Recharts** for charts — lightweight, composable, well-maintained
- **Mock data** covers 3 months of transactions (Jan–Mar 2024) across multiple categories to make charts meaningful
- **Role simulation** is frontend-only via a dropdown — no auth needed as per requirements

---

## Assumptions Made

- Currency is USD
- Roles are simulated on the frontend with no backend auth
- Data is seeded from mock data on first load; changes are persisted via localStorage
