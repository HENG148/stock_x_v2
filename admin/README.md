# StockX v2: Admin Panel

The internal dashboard of StockX v2, a marketplace for sneakers, apparel and collectibles. Administrators use it to watch store metrics and manage the product catalog.

## Contents

- [Overview](#overview)
- [Key features](#key-features)
- [Tech stack](#tech-stack)
- [Screenshots](#screenshots)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [API reference](#api-reference)
- [Database](#database)
- [Authentication and authorization](#authentication-and-authorization)
- [Deployment](#deployment)
- [Known issues](#known-issues)
- [Future improvements](#future-improvements)
- [Author](#author)

## Overview

The storefront needs a way to add and maintain what it sells. This app provides that, separate from the customer site and limited to the `admin` role.

**Goals**

- Show the state of the store at a glance
- Add and edit products without touching the database
- Control which storefront sections a product appears in

| Folder | Role |
| --- | --- |
| `admin/` | Admin dashboard (this document) |
| `client/` | [Customer storefront](../client) |
| `server/` | REST API and database |

## Key features

### Dashboard

| Metric | Definition |
| --- | --- |
| Revenue | Total of `paid`, `shipped` and `completed` orders created this month (Asia/Phnom_Penh) |
| Orders | All orders except cancelled |
| Products | All products |
| Customers | Users with the `customer` role |

### Product management
- List with 20 products per page
- Search by name, brand or SKU
- Create and edit products
- Fields: name, brand, SKU, category, subcategory, retail price, image URL, description
- Suggested brands, or type a new one
- Form validation with Zod

### Merchandising
Assign a product to **Recommended**, **Trending** or **New arrivals**. Choosing one of these also marks it as featured.

### Access control
Admin sign-in, a guard on all panel pages, and logout.

### Not available yet
Order management and settings are placeholder pages. Deleting products and managing categories or users are supported by the API but have no screens.

## Tech stack

| Area | Technology |
| --- | --- |
| Language | TypeScript |
| Frontend | Next.js 16 (App Router, Cache Components), React 19 |
| Styling | Tailwind CSS 4, shadcn, Base UI, lucide-react |
| Server state | TanStack Query |
| Validation | Zod |
| Backend | Node.js, Express 5 |
| Database and ORM | PostgreSQL 16, Drizzle ORM |
| Authentication | Server-side sessions in an HTTP-only cookie |
| Tooling | ESLint, Docker Compose, Vercel configuration |

## Screenshots

The repository does not contain screenshots yet.

## Architecture

```mermaid
flowchart LR
    B[Admin's browser] -->|pages| A[Admin<br/>Next.js :3001]
    B -->|REST with session cookie| S[API<br/>Express :4000]
    S -->|Drizzle ORM| D[(PostgreSQL)]
```

The browser calls the API directly, with cookies included. The API checks the session and role on every protected request.

Within the app, data flows through one path:

```
page → component → hook (TanStack Query) → service → lib/api.ts
```

## Project structure

```
admin/
├── public/
├── src/
│   ├── app/
│   │   ├── (panel)/          # guarded: dashboard, products, orders, setting
│   │   ├── login/
│   │   ├── layout.tsx
│   │   └── provider.tsx      # TanStack Query provider
│   ├── features/
│   │   ├── admin/            # route guard
│   │   ├── auth/             # login, logout, session
│   │   ├── categories/       # category queries
│   │   ├── overview/         # KPI cards
│   │   └── products/         # table, forms, schema, mapper
│   ├── components/           # sidebar, form sections, UI
│   ├── lib/                  # API client, utilities
│   ├── config/env.ts         # environment validation
│   ├── constants/            # navigation links
│   └── utils/                # formatting
├── Dockerfile
├── next.config.ts
└── package.json
```

### Routes

| Route | Page |
| --- | --- |
| `/` | Redirects to `/dashboard` |
| `/login` | Admin sign-in |
| `/dashboard` | Store metrics |
| `/products` | Product list |
| `/products/new` | Add a product |
| `/products/[slug]/edit` | Edit a product |
| `/orders`, `/setting` | Placeholders |

## Getting started

### Prerequisites

- Node.js 22
- npm
- Docker with Docker Compose

### 1. Clone

```bash
git clone https://github.com/HENG148/stock_x_v2.git
cd stock_x_v2
```

### 2. Configure

Create the files described in [Environment variables](#environment-variables).

### 3. Start the database and API

```bash
docker compose up -d db
cd server
npm ci
npm run db:migrate
npm run dev              # http://localhost:4000
```

### 4. Start the admin panel

In a second terminal, from the repository root:

```bash
cd admin
npm ci
npm run dev -- -p 3001   # http://localhost:3001
```

### 5. Create an admin account

Register through the [client](../client) (see [Known issues](#known-issues)), then promote the account from the repository root:

```bash
docker compose exec db psql -U stockx -d stockx \
  -c "UPDATE users SET role = 'admin' WHERE email = 'you@example.com';"
```

### Scripts

| Command (in `admin/`) | Description |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

## Environment variables

### `admin/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Required. API address for the browser, fixed at build time. |

### Root `.env`

```env
POSTGRES_PASSWORD=change-me
```

### `server/.env`

Copy `server/.env.example`. The password in `DATABASE_URL` must match the root `.env`, and `CORS_ORIGINS` must include `http://localhost:3001`.

## API reference

Endpoints used by this app, under `/api/v1`.

| Method | Route | Purpose | Access |
| --- | --- | --- | --- |
| POST | `/auth/login` | Sign in | Public |
| POST | `/auth/logout` | Sign out | Public |
| GET | `/auth/me` | Current user | Signed in |
| GET | `/admin/overview` | Dashboard metrics | Admin |
| GET | `/categories` | Category options | Public |
| GET | `/products` | List and search | Public |
| GET | `/products/:slug` | Load a product to edit | Public |
| POST | `/products` | Create a product | Admin |
| PATCH | `/products/:id` | Update a product | Admin |

## Database

The admin app has no direct database access. The API owns the PostgreSQL schema (`server/src/db/schema`) and migrations (`server/src/db/migrations`).

```mermaid
erDiagram
    categories |o--o{ categories : parent
    categories |o--o{ products : groups
    products ||--o{ order_items : "sold in"
    orders ||--o{ order_items : contains
    users ||--o{ orders : "buys or sells"
    users ||--o{ sessions : has
```

Apply migrations with `npm run db:migrate` in `server/`.

## Authentication and authorization

1. The admin signs in with email and password.
2. The API sets an HTTP-only session cookie, valid for 7 days by default.
3. `AdminGuard` calls `/auth/me` and sends anyone without the `admin` role to `/login`.
4. The API separately enforces the `admin` role on admin endpoints.

| Role | Panel access |
| --- | --- |
| `admin` | Full |
| `customer` | None |

The guard runs in the browser and is for navigation only. The API is the security boundary.

## Deployment

### Docker Compose

From the repository root:

```bash
docker compose up --build
```

The panel is served at `http://localhost:3001` from a Next.js standalone build. Building requires internet access to download the Inter font from Google Fonts.

### Vercel

`vercel.json` routes `/admin` to this app. The app sets no `basePath`, so this route is unverified. There is no confirmed public URL.

## Known issues

- **Registration rejects new emails** because of an inverted check in the API, which blocks creating the first account.
- **Choosing "All products" does not remove the featured flag** once it is set.
- A signed-in customer is returned to the login page without an explanation.

## Future improvements

These are proposals, not existing features.

- Order management
- Settings page
- Product deletion
- Category and user management
- A featured-until date field (the form logic supports it, but there is no input)
- Automated tests
- Screenshots

## Author

**R.Sokheng**

- GitHub: [@HENG148](https://github.com/HENG148)
- Repository: [stock_x_v2](https://github.com/HENG148/stock_x_v2)
