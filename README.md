# Finance Tracker Web App (MVP)

## System Architecture Overview
- **Frontend:** Next.js (React), TypeScript, Tailwind CSS, Recharts for charts.
- **Backend:** Node.js + Express REST API, JWT auth, PostgreSQL.
- **Data flow:** Frontend calls REST endpoints via a typed API client; backend handles auth, validation, and business logic; PostgreSQL stores normalized data.
- **Hosting (suggested):** Vercel (frontend), Render/Fly.io (API), managed Postgres (Neon/Supabase).

## Database Schema (tables + fields)
### users
- id (UUID, PK)
- email (VARCHAR, unique, indexed)
- password_hash (VARCHAR, nullable if OTP-only)
- otp_code (VARCHAR, nullable)
- otp_expires_at (TIMESTAMPTZ, nullable)
- is_verified (BOOLEAN, default false)
- created_at (TIMESTAMPTZ)
- updated_at (TIMESTAMPTZ)

### user_profiles
- id (UUID, PK)
- user_id (UUID, FK -> users.id, unique, indexed)
- full_name (VARCHAR)
- currency (VARCHAR(3))
- income_range (VARCHAR)
- primary_goal (VARCHAR)
- created_at (TIMESTAMPTZ)
- updated_at (TIMESTAMPTZ)

### categories
- id (UUID, PK)
- user_id (UUID, FK -> users.id, nullable for defaults, indexed)
- name (VARCHAR)
- type (VARCHAR, enum: income|expense)
- is_default (BOOLEAN, default false)
- created_at (TIMESTAMPTZ)
- updated_at (TIMESTAMPTZ)

### transactions
- id (UUID, PK)
- user_id (UUID, FK -> users.id, indexed)
- category_id (UUID, FK -> categories.id, indexed)
- type (VARCHAR, enum: income|expense)
- amount (NUMERIC(12,2))
- currency (VARCHAR(3))
- occurred_at (DATE, indexed)
- note (TEXT)
- created_at (TIMESTAMPTZ)
- updated_at (TIMESTAMPTZ)

### budgets
- id (UUID, PK)
- user_id (UUID, FK -> users.id, indexed)
- category_id (UUID, FK -> categories.id, indexed)
- month (DATE, first day of month, indexed)
- amount (NUMERIC(12,2))
- created_at (TIMESTAMPTZ)
- updated_at (TIMESTAMPTZ)

### savings_goals
- id (UUID, PK)
- user_id (UUID, FK -> users.id, indexed)
- name (VARCHAR)
- target_amount (NUMERIC(12,2))
- target_date (DATE, nullable)
- created_at (TIMESTAMPTZ)
- updated_at (TIMESTAMPTZ)

### savings_contributions
- id (UUID, PK)
- savings_goal_id (UUID, FK -> savings_goals.id, indexed)
- user_id (UUID, FK -> users.id, indexed)
- amount (NUMERIC(12,2))
- contributed_at (DATE, indexed)
- created_at (TIMESTAMPTZ)
- updated_at (TIMESTAMPTZ)

**Indexing recommendations**
- users.email unique index
- transactions: (user_id, occurred_at), (user_id, category_id)
- budgets: (user_id, month)
- savings_contributions: (user_id, contributed_at), (savings_goal_id, contributed_at)

## API Contract (endpoint list + payloads)
### Auth
- **POST /auth/request-otp**
  - Request: `{ "email": "user@example.com" }`
  - Response: `{ "message": "OTP sent" }`
- **POST /auth/verify-otp**
  - Request: `{ "email": "user@example.com", "otp": "123456" }`
  - Response: `{ "token": "<jwt>", "user": { "id": "...", "email": "..." } }`
- **POST /auth/logout**
  - Response: `{ "message": "Logged out" }`

### Onboarding / Profile
- **POST /profile**
  - Request: `{ "fullName": "", "currency": "USD", "incomeRange": "", "primaryGoal": "" }`
  - Response: `{ "profile": { ... } }`
- **GET /profile**
  - Response: `{ "profile": { ... } }`

### Transactions
- **GET /transactions?month=YYYY-MM**
  - Response: `{ "transactions": [ ... ] }`
- **POST /transactions**
  - Request: `{ "type": "expense", "categoryId": "...", "amount": 25.5, "currency": "USD", "occurredAt": "2024-07-01", "note": "" }`
  - Response: `{ "transaction": { ... } }`
- **PUT /transactions/:id**
  - Request: `{ "categoryId": "...", "amount": 30, "note": "" }`
  - Response: `{ "transaction": { ... } }`
- **DELETE /transactions/:id**
  - Response: `{ "message": "Deleted" }`

### Categories
- **GET /categories**
  - Response: `{ "categories": [ ... ] }`
- **POST /categories**
  - Request: `{ "name": "Groceries", "type": "expense" }`
  - Response: `{ "category": { ... } }`

### Budgets
- **GET /budgets?month=YYYY-MM**
  - Response: `{ "budgets": [ ... ] }`
- **POST /budgets**
  - Request: `{ "categoryId": "...", "month": "2024-07-01", "amount": 400 }`
  - Response: `{ "budget": { ... } }`

### Savings Goals
- **GET /savings-goals**
  - Response: `{ "goals": [ ... ] }`
- **POST /savings-goals**
  - Request: `{ "name": "Emergency Fund", "targetAmount": 2000, "targetDate": "2024-12-31" }`
  - Response: `{ "goal": { ... } }`
- **POST /savings-goals/:id/contributions**
  - Request: `{ "amount": 150, "contributedAt": "2024-07-10" }`
  - Response: `{ "contribution": { ... } }`

### Dashboard Summary
- **GET /dashboard?month=YYYY-MM**
  - Response: `{ "summary": { "income": 0, "expenses": 0, "net": 0, "budgetUsed": 0 }, "charts": { "byCategory": [ ... ], "trend": [ ... ] } }`

### Reports
- **GET /reports/monthly?month=YYYY-MM**
  - Response: `{ "report": { "income": 0, "expenses": 0, "savings": 0, "topCategories": [ ... ] } }`
- **GET /reports/trends?from=YYYY-MM&to=YYYY-MM**
  - Response: `{ "trend": [ { "month": "2024-01", "net": 0 } ] }`

## Frontend Component Breakdown
### Folder structure
- `src/`
  - `app/` (Next.js routes)
  - `components/`
    - `layout/` (AppShell, Sidebar, Header)
    - `ui/` (Button, Input, Select, Modal, Card, EmptyState)
    - `charts/` (CategoryPie, TrendLine)
  - `features/`
    - `auth/` (LoginForm, OtpForm)
    - `onboarding/` (OnboardingForm)
    - `dashboard/` (SummaryCards, DashboardCharts)
    - `transactions/` (TransactionList, TransactionItem, AddTransactionModal)
    - `budgets/` (BudgetList, BudgetCard)
    - `savings/` (SavingsGoalList, SavingsGoalCard, AddContributionModal)
    - `reports/` (MonthlyReport, TrendsReport)
    - `settings/` (ProfileForm, CurrencySelector)
  - `lib/`
    - `api/` (client, endpoints)
    - `state/` (store, slices)
    - `utils/` (date, currency, format)
  - `styles/`

### Screens
- Login / OTP
- Onboarding
- Dashboard
- Add Transaction (modal)
- Transactions list
- Budgets
- Savings goals
- Reports
- Settings

### State management strategy
- React Query for server state (transactions, budgets, goals, reports)
- Zustand or Redux Toolkit for UI state (modals, filters, selected month)

### API integration layer
- `lib/api/client.ts` with fetch/axios wrapper + auth token handling
- `lib/api/endpoints.ts` for typed endpoint functions

### Error, loading, and empty states
- Skeletons for lists/cards
- `EmptyState` component for no data
- Toasts for errors and success

## Backend Logic Breakdown
- **Monthly calculations:** Sum income/expenses by month, compute net and savings rate.
- **Budget usage:** Sum expense transactions by category for the month; compute usage percentage.
- **Savings progress:** Sum contributions per goal; compute progress vs target.
- **Simple insights:** Top spending categories, largest single expense, best savings month.

## Recommended Development Order
1. Set up repo structure + tooling (lint, format, env)
2. Build database schema + migrations
3. Implement auth (OTP + JWT)
4. Build core CRUD: categories, transactions
5. Budgets + savings goals + contributions
6. Dashboard + reports endpoints
7. Frontend scaffolding + routing
8. Auth + onboarding UI
9. Core screens + charts
10. Settings + polish + empty states

## Production-readiness checklist
- Environment variables managed
- Database migrations automated
- API input validation + rate limiting
- JWT rotation + secure cookies
- Logging + error tracking
- Monitoring + health checks
- Backup strategy for database
- CI with lint/test
- Security headers + CORS
- Accessibility checks
