# 💵 Budget Planner

A simple, intuitive budgeting app to help you manage your income and allocate it effectively.

## Features

- **Income Tracking**: Enter your salary and investment income
- **Budget Allocation**: Allocate funds to:
  - 🛒 Groceries
  - 💳 Expenses
  - 🏠 Rent
  - 💰 Savings
- **Real-time Summary**: See your total income, allocations, and remaining balance
- **Visual Breakdown**: Progress bars showing allocation percentages
- **Data Persistence**: Your budget automatically saves to local storage
- **Responsive Design**: Works great on desktop, tablet, and mobile

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Usage

1. Enter your **Salary** and **Investments** in the Income section
2. Allocate amounts to each category (Groceries, Expenses, Rent, Savings)
3. Watch the summary update in real-time:
   - Total allocations
   - Remaining balance (or overage warning)
   - Percentage breakdown for each category
4. Click "Reset Budget" to clear all data

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## Technologies Used

- React 18
- CSS3
- Local Storage API
- Modern, responsive CSS Grid and Flexbox

## License

MIT
