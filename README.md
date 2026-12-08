# Orvane Spend Approval — Frontend

Next.js 16 frontend for the Orvane internal spend approval system.

## Tech stack

- **Framework**: Next.js 16 (App Router, TypeScript)
- **Styling**: Tailwind CSS v4
- **UI components**: shadcn/ui (Base UI primitives)
- **Data fetching**: TanStack React Query v5
- **Forms**: React Hook Form + Zod
- **Charts**: Recharts (via shadcn chart)
- **Icons**: Lucide React, Lordicon (`@lordicon/react`)
- **Notifications**: Sonner

## Prerequisites

- Node.js 20 or later
- The backend API running (see `spend-approval-backend`)

## Installation

```bash
# Install dependencies
npm install
```

## Environment variables

Create a `.env.local` file at the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Running the app

```bash
# Development server
npm run dev
# or if npm scripts have issues with your Node version:
node node_modules/next/dist/bin/next dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Demo accounts

| Role      | Email                       | Password   |
|-----------|-----------------------------|------------|
| Employee  | employee@orvane.example     | password   |
| Manager   | manager@orvane.example      | password   |
| Approver  | nadia@orvane.example        | password   |
| Finance   | finance@orvane.example      | password   |

## Project structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (app)/              # Authenticated layout (sidebar + header)
│   │   ├── dashboard/
│   │   ├── requests/
│   │   ├── inbox/
│   │   └── finance/
│   └── sign-in/
├── components/
│   ├── common/             # Shared layout components (sidebar, nav, banner)
│   ├── form/               # Reusable form field wrappers
│   └── ui/                 # shadcn/ui primitives
├── features/               # Feature-scoped components, hooks, services
│   ├── dashboard/
│   ├── requests/
│   ├── inbox/
│   ├── finance/
│   └── sign-in/
└── providers/              # React context providers (QueryProvider)
```

## Building for production

```bash
npm run build
npm start
```
