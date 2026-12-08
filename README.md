# Nexa Analytics

Premium SaaS Analytics & Business Intelligence Dashboard built with React, Vite, React Router, Recharts, and Lucide Icons.

> **Disclaimer:** All datasets displayed in Nexa Analytics are static demo datasets stored locally in browser `localStorage` for showcase purposes. Authentication is frontend-only demo authentication and is **not** production-grade server authentication.

## Features

- **Authentication (`/login`)**: Split-layout login screen, show/hide password toggle, form validation, loading state, "Remember me" session persistence, and route protection (`ProtectedRoute`).
- **Overview Dashboard (`/`)**: Welcome header, 4 KPI stat cards with sparklines, interactive Revenue Overview area chart (Daily / Weekly / Monthly), Revenue by Category donut chart, Monthly Sales Performance bar chart, Recent Transactions table, and Recent Activity feed.
- **Analytics (`/analytics`)**: Period-over-period comparison toggle, global date window selector (`7d`, `30d`, `90d`, `12m`), Daily / Weekly / Monthly granularity controls, Revenue Analytics, User Growth, Conversion Tracking, Traffic Sources, Device Breakdown, and Geographic Performance.
- **User Management (`/users`)**: Full CRUD (Add, View Details, Edit, Delete with confirmation modal), form validation, search, role & status filters, sortable columns, pagination, and `localStorage` persistence.
- **Transaction Management (`/transactions`)**: Search, payment status & date window filters, sorting by amount/date, transaction receipt details modal, pagination, and CSV export.
- **Notifications (`/notifications`) & Header Panel**: Unread badge counters, mark as read, mark all as read, delete notifications, and All/Unread filtering.
- **Settings (`/settings`)**: Profile editing & avatar upload/URL, Dark/Light theme switching across the entire app, notification preferences toggles, and password update validation.

## Tech Stack

- React 18 (JavaScript)
- Vite 6
- React Router DOM 6
- Recharts
- Lucide React
- CSS3 with custom design tokens (`variables.css`)
- Browser `localStorage` / `sessionStorage`

## Demo Credentials

- **Email:** `admin@nexa.com`
- **Password:** `Nexa@123`

## Installation & Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Production Build & Preview

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` directory to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages with SPA fallback).
