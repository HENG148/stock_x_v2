# StockX v2: Client

The customer storefront of StockX v2, a marketplace for sneakers, apparel and collectibles. It is built with Next.js and talks to an Express REST API backed by PostgreSQL.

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

StockX v2 models a resale marketplace: buyers place bids, sellers list asks, and each product has market prices per size. The client is where shoppers discover products and follow the ones they care about.

**Goals**

- Make products easy to find by category, brand, search and price
- Show market information on each product
- Provide accounts with verified email addresses

The repository holds three applications:

| Folder | Role |
| --- | --- |
| `client/` | Customer storefront (this document) |
| `admin/` | Admin dashboard |
| `server/` | REST API and database |

## Key features

### Shopping
- Home page with banner, recommended, trending and popular brands
- Browse by category and subcategory, with search
- Brand filter (Nike, Jordan, Adidas, New Balance, Yeezy)
- Sort by newest or price; 24 products per page
- A to Z brand directory

### Product page
- Product details
- Lowest ask, highest bid and last sale
- Size selector with US men's, US women's, UK, CM, KR and EU units

### Account
- Three-step registration with an email code (see [Known issues](#known-issues))
- Login and logout
- Watchlist toggle on products

### Admin
Lives in [`admin/`](../admin), not in this app: dashboard metrics, product list, product creation and editing.

### Orders, bids and listings
The API has bid and listing endpoints, but this client has no screens for them. Order routes are not yet enabled.

## Tech stack

| Area | Technology |
| --- | --- |
| Language | TypeScript |
| Frontend | Next.js 16 (App Router, Cache Components), React 19 |
| Styling | Tailwind CSS 4, shadcn, Base UI, lucide-react |
| Server state | TanStack Query |
| Validation | Zod |
| Backend | Node.js, Express 5, Pino, Helmet, express-rate-limit |
| Database and ORM | PostgreSQL 16, Drizzle ORM |
| Authentication | Custom server-side sessions in an HTTP-only cookie |
| Tooling | ESLint, Docker Compose, Vercel configuration |

## Screenshots

The repository does not contain screenshots yet.

## Architecture

```mermaid
flowchart LR
    B[Browser] -->|pages| C[Client<br/>Next.js :3000]
    A[Admin<br/>Next.js :3001]
    B -->|pages| A
    B -->|REST with session cookie| S[API<br/>Express :4000]
    C -->|server-side requests| S
    S -->|Drizzle ORM| D[(PostgreSQL)]
```

- **Browser requests** go straight to the API at `NEXT_PUBLIC_API_URL`, with cookies included.
- **Server-side requests** from Next.js render parts of pages.
- **The API** is versioned under `/api/v1` and organized as route, controller, service and repository.

## Project structure

```
client/
├── public/
├── src/
│   ├── app/
│   │   ├── (auth)/          # login, register
│   │   ├── (home)/          # home, browse, products, brands, watchlist
│   │   ├── layout.tsx
│   │   └── provider.tsx     # TanStack Query provider
│   ├── features/            # auth, brand, categories, products, watchlist
│   ├── components/
│   │   ├── layout/          # header, auth and browse layouts
│   │   ├── section/         # home and product page sections
│   │   └── ui/              # shared controls
│   ├── lib/                 # API clients and helpers
│   ├── config/env.ts        # environment validation
│   ├── constants/           # brand data
│   ├── types/               # shared types
│   └── utils/               # URL and price helpers
├── Dockerfile
├── next.config.ts
└── package.json
```

Each folder in `features/` groups the components, hooks and API service for one domain.

### Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/browse`, `/browse/[slug]` | All products, or one category |
| `/products/[slug]` | Product details |
| `/brands` | Brand directory |
| `/login`, `/register` | Account |
| `/watchlist`, `/about`, `/news` | Placeholders |

Browse accepts `q`, `brand`, `section` (`recommended`, `trending`, `new_arrivals`), `sort` (`newest`, `price_asc`, `price_desc`) and `page`.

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
npm run dev          # http://localhost:4000
```

### 4. Start the client

In a second terminal, from the repository root:

```bash
cd client
npm ci
npm run dev          # http://localhost:3000
```

### Scripts

| Command (in `client/`) | Description |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

## Environment variables

### `client/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
API_URL=http://localhost:4000
```

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Required. API address for the browser, fixed at build time. |
| `API_URL` | API address for server-only code (category bar, session helper). |

### Root `.env` (Docker Compose)

```env
POSTGRES_PASSWORD=change-me
```

`POSTGRES_USER` and `POSTGRES_DB` are optional and default to `stockx`.

### `server/.env`

Copy `server/.env.example`. The password in `DATABASE_URL` must match the root `.env`.

| Variable | Description |
| --- | --- |
| `NODE_ENV` | `development`, `test` or `production` |
| `PORT` | API port |
| `DATABASE_URL` | PostgreSQL connection string |
| `CORS_ORIGINS` | Allowed origins, comma separated (required) |
| `SESSION_COOKIE_NAME` | Session cookie name |
| `SESSION_TTL_HOURS` | Session lifetime |
| `COOKIE_SECURE` | `true` when served over HTTPS |
| `TRUST_PROXY` | `true` behind a reverse proxy |
| `LOG_LEVEL` | Log verbosity |

## API reference

Base path: `/api/v1`. **User** means a signed-in session; **Admin** means the `admin` role.

| Method | Route | Purpose | Access |
| --- | --- | --- | --- |
| POST | `/auth/register/send-code` | Send verification code | Public |
| POST | `/auth/register/verify-code` | Verify code | Public |
| POST | `/auth/register` | Create account | Public |
| POST | `/auth/login` | Sign in | Public |
| POST | `/auth/logout` | Sign out | Public |
| GET | `/auth/me` | Current user | User |
| GET | `/categories`, `/categories/:slug` | Read categories | Public |
| POST | `/categories` | Create category | Admin |
| PATCH, DELETE | `/categories/:id` | Change or remove category | Admin |
| GET | `/products`, `/products/:slug` | Read products | Public |
| POST | `/products` | Create product | Admin |
| PATCH, DELETE | `/products/:id` | Change or remove product | Admin |
| GET, POST | `/watchlist` | List or add | User |
| DELETE | `/watchlist/:productId` | Remove | User |
| POST | `/bids` | Place a bid | User |
| GET | `/bids/me`, `/bids/:id` | Read own bids | User |
| PATCH | `/bids/:id` | Update a bid | User |
| POST | `/bids/:id/cancel` | Cancel a bid | User |
| POST | `/listings` | Create a listing | User |
| GET | `/listings/me` | Read own listings | User |
| PATCH | `/listings/:id` | Update a listing | User |
| POST | `/listings/:id/cancel` | Cancel a listing | User |
| PATCH | `/users/me` | Update profile | User |
| GET | `/users`, `/users/:id` | Read users | Admin |
| PATCH | `/users/:id/role` | Change role | Admin |
| GET | `/admin/overview` | Dashboard metrics | Admin |

Limits: 300 requests per minute per IP; authentication routes other than logout and `me` allow 10 per 15 minutes.

## Database

PostgreSQL, with schemas in `server/src/db/schema` and migrations in `server/src/db/migrations`.

```mermaid
erDiagram
    users ||--o{ sessions : has
    users ||--o{ watchlist : saves
    users ||--o{ bids : places
    users ||--o{ listings : creates
    users ||--o{ orders : "buys or sells"
    users ||--o{ notifications : receives
    categories |o--o{ categories : parent
    categories |o--o{ products : groups
    products ||--o{ watchlist : "saved in"
    products ||--o{ bids : receives
    products ||--o{ listings : "listed as"
    products ||--o{ order_items : "sold in"
    orders ||--o{ order_items : contains
    listings |o--o| orders : fulfils
    bids |o--o| orders : fulfils
```

`email_verification_codes` stores hashed registration codes and is keyed by email.

From `server/`:

| Command | Description |
| --- | --- |
| `npm run db:migrate` | Apply migrations |
| `npm run db:generate` | Generate a migration from schema changes |
| `npm run db:studio` | Open Drizzle Studio |

## Authentication and authorization

### Registration
1. Submit name and email; the API creates a 6-digit code.
2. Submit the code; the API returns a verification token.
3. Choose a password of at least 8 characters.

The code is printed in the API logs, not emailed. It lasts 10 minutes, with 5 attempts, a 60-second resend cooldown and 5 sends per hour.

### Sessions
Login sets an HTTP-only, `SameSite=Lax` cookie. The database stores only a hash of the token. Sessions last 7 days by default.

### Roles
`customer` (default) and `admin`.

### Protected routes
The API enforces access. The client has no route middleware; it sends signed-out users to `/login` when they use the watchlist button.

To make an account an admin:

```bash
docker compose exec db psql -U stockx -d stockx \
  -c "UPDATE users SET role = 'admin' WHERE email = 'you@example.com';"
```

## Deployment

### Docker Compose

```bash
docker compose up --build
```

| Service | URL |
| --- | --- |
| Client | http://localhost:3000 |
| Admin | http://localhost:3001 |
| API | http://localhost:4000 |
| PostgreSQL | `localhost:5433` |

Compose runs migrations before starting the API. The client image uses Next.js standalone output.

### Vercel

`vercel.json` defines `client`, `admin` and `server` services, sending `/api/*` to the server and `/admin` to the admin app. This setup has not been verified, and there is no confirmed public URL.

## Known issues

- **Registration rejects new emails:** the existing-account check in `sendCode` is inverted.
- **Product pages under Docker:** server-side rendering uses `localhost:4000`, which is not the API inside the client container.
- The header and account menu link to pages that do not exist: Sell, Profile, Orders, Bids, Listings and Admin.

## Future improvements

These are proposals, not existing features.

- Buy Now and Make Offer flows
- Screens for selling, bids, listings and orders
- A working watchlist page
- Notifications
- Real email delivery
- Brand directory loaded from the API
- Automated tests
- Screenshots

## Author

**R.Sokheng**

- GitHub: [@HENG148](https://github.com/HENG148)
- Repository: [stock_x_v2](https://github.com/HENG148/stock_x_v2)
