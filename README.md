# School Canteen Ordering Prototype

This is a small frontend prototype for a school canteen digital ordering system, built with Next.js and TypeScript.

The app demonstrates:

- Snack browsing
- Student creation
- Order placement
- Student details with spending and order history
- Modular, reusable UI components

## Tech Stack

- Next.js (App Router)
- React + TypeScript
- Zustand (global state for active student + cart)
- React Hook Form (form handling and validation)
- Tailwind CSS (utility-first styling)
- LocalStorage (students, orders, and persisted cart state)
- JSON mock data (snacks)

## Setup Instructions

1. Install dependencies

```bash
npm install
```

2. Start development server

```bash
npm run dev
```

3. Open in browser

- http://localhost:3000

## Build, Lint, and Run

```bash
npm run lint
npm run build
npm run start
```

## Implemented User Flow

1. Landing page
2. Register student
3. View snacks on menu page
4. Add items to cart and place order
5. View students list
6. Open student detail page for spending + order history

## Assignment Requirement Coverage

### Core Functional Requirements

1. Viewing available snacks
- Implemented on menu page with image, name, description, and price.

2. Creating students
- Implemented with registration form and auto-generated referral code.

3. Placing orders
- Implemented through cart flow with quantity controls (1-5), total calculation, and confirmation modal.

4. Viewing student details with spending and past orders
- Implemented on student detail page with per-order breakdown and total spent.

### Must-Demonstrate Areas

1. Local/global state management
- Implemented with Zustand in [src/store/useCartStore.ts](src/store/useCartStore.ts).

2. Form handling and validation
- Implemented with React Hook Form on registration.

3. Component composition and reusability
- Reusable domain and UI components implemented:
	- [src/components/domain/SnackCard.tsx](src/components/domain/SnackCard.tsx)
	- [src/components/domain/StudentListItem.tsx](src/components/domain/StudentListItem.tsx)
	- [src/components/domain/CartItemRow.tsx](src/components/domain/CartItemRow.tsx)
	- [src/components/domain/CartSummary.tsx](src/components/domain/CartSummary.tsx)
	- [src/components/domain/OrderModal.tsx](src/components/domain/OrderModal.tsx)

4. API integration (mocked)
- Implemented via async wrapper functions in [src/lib/mockApi.ts](src/lib/mockApi.ts).

5. Good UX (navigation/loading/errors)
- Route-based navigation with shared navbar.
- Loading and error states are implemented across key pages.
- Cart confirmation and feedback toasts are included.

## Mock Data and API Approach

No real backend is used in this prototype.

- Snack catalog source: [public/mock/snacks.json](public/mock/snacks.json)
- API-like async methods: [src/lib/mockApi.ts](src/lib/mockApi.ts)
- Persistence utilities: [src/lib/storage.ts](src/lib/storage.ts)

The mock API provides equivalents of:

- GET /snacks
- GET /students
- GET /students/:id
- POST /students
- POST /orders

## Project Structure

- [src/app](src/app): App Router pages
- [src/components/ui](src/components/ui): Reusable base components
- [src/components/domain](src/components/domain): Domain-level reusable components
- [src/lib](src/lib): Mock API, storage, utility logic
- [src/store](src/store): Zustand state
- [src/types](src/types): Shared TypeScript models

## Notes for Evaluators

- Bonus implemented:
	- TypeScript
	- Responsive layout with Tailwind CSS
	- Loading/error states
	- LocalStorage persistence
- Bonus not implemented:
	- React Query / SWR (current build uses manual async fetching)

## Submission Files

- This README: [README.md](README.md)
