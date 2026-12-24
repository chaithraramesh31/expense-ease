# ExpenseEase – Personal Expense Tracker

ExpenseEase is a responsive personal finance application built with React, Redux Toolkit and Tailwind CSS.

It allows users to manage income and expenses, track monthly spending and visualize financial data through
interactive charts.

## Live Demo

[View Live Application](https://expense-ease-tracker.vercel.app/)

## Features

- Add, edit and delete income and expense transactions
- Search transactions by title and category
- Filter transactions by type and category
- Sort transactions by date and amount
- Monthly income, expenses and balance overview
- Expense breakdown by category
- Six-month expense history
- Income vs. expense comparison
- LocalStorage data persistence
- Responsive mobile and desktop layouts
- Automated unit tests for Redux reducers and selectors

## Tech Stack

- React JS
- Redux Toolkit
- React Router
- Tailwind CSS
- Recharts
- Lucide React
- Vitest
- Vite

## Screenshots

### Dashboard

![Dashboard](docs/dashboard.png)

### Transactions

![Transactions](docs/transactions.png)

### Add Transaction

![Add Transaction](docs/add-transaction.png)

### Mobile View

![Mobile View](docs/mobile.png)

## Getting Started

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Running Tests

```bash
npm test
```

## Build for Production

```bash
npm run build
```

## Data Persistence

Transaction data is stored locally in the browser using localStorage.

The application does not currently require a backend, database or user authentication.

## Future Enhancements

- User authentication
- REST API and database integration
- Budget management
- Recurring transactions
- CSV and PDF export
- Cloud data synchronization

## Author

Chaithra R