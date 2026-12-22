# StockX v2: API Server

The REST API behind StockX v2, a marketplace for sneakers, apparel and collectibles. It serves the [customer storefront](../client) and the [admin panel](../admin).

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

StockX v2 models a resale market: sellers post **listings** (asks) and buyers post **bids** for a product in a given size. This server owns the data, business rules and access control.

**Goals**

- A versioned REST API shared by both web apps
- Validated input and consistent responses
- Safe handling of accounts, sessions and ownership

## Key features

| Area | What it does |
| --- | --- |
| Accounts | Email-code registration, login, logout, profile update |
| Catalog | Products and nested categories, with search, filters, sorting and pagination |
| Market data | Lowest ask, highest bid and last sale on product details |
| Listings and bids | Create, update and cancel; overdue ones expire hourly |
| Watchlist | Save and remove products |
| Administration | Manage products, categories and user roles; dashboard metrics |

**Business rules**

- A user cannot post a bid that would match their own ask, or the reverse.
- Another user's listing or bid is reported as not found.
- Admins cannot change their own role.
- Featured products default to 14 days.
- A product with orders cannot be deleted.

Order, matching and notification code is present but **not yet connected** (see [Known issues](#known-issues)).

## Tech stack

| Area | Technology |
| --- | --- |
| Language | TypeScript |
| Runtime and framework | Node.js 22, Express 5 |
| Database and ORM | PostgreSQL 16, Drizzle ORM, node-postgres |
| Validation | Zod |
| Passwords | Argon2id (older bcrypt hashes are upgraded at login) |
| Security | Helmet, CORS allow list, express-rate-limit |
| Logging | Pino |
| Tooling | tsx, TypeScript compiler, Drizzle Kit, Vitest, Prettier, Docker |

## Screenshots

Not applicable: this is an API with no user interface.

## Architecture

```mermaid
flowchart LR
    C[Client :3000] --> M
    A[Admin :3001] --> M
    subgraph API [Express API :4000]
      M[Middleware<br/>logging, Helmet, CORS,<br/>rate limit, parsing] --> R[Routes<br/>auth, validation]
      R --> CT[Controllers] --> S[Services] --> RP[Repositories]
    end
    RP -->|Drizzle ORM| D[(PostgreSQL)]
```

| Layer | Responsibility |
| --- | --- |
| Route | URL, authentication, authorization, input schema |
| Controller | Read the request, send the response |
| Service | Business rules |
| Repository | Database queries |

## Project structure

```
server/
├── src/
│   ├── server.ts          # startup, hourly cleanup, shutdown
│   ├── app.ts             # middleware and route mounting
│   ├── config/            # env, database, CORS, logger, docs
│   ├── db/
│   │   ├── schema/        # Drizzle tables
│   │   ├── migrations/    # SQL migrations
│   │   └── migrate.ts
│   ├── middlewares/       # auth, roles, validation, rate limits, errors
│   ├── modules/           # auth, users, category, products, listing, bids,
│   │                      # watchlists, orders, notification, overview,
│   │                      # verifications
│   ├── shared/            # errors, validators, email, constants, types
│   ├── utils/             # passwords, tokens, slugs, responses
│   └── docs/              # OpenAPI registry
├── tests/
├── drizzle.config.ts
├── dockerfile
└── package.json
```

## Getting started

### Prerequisites

- Node.js 22
- npm
- Docker with Docker Compose, or your own PostgreSQL 16

### Installation

```bash
git clone https://github.com/HENG148/stock_x_v2.git
cd stock_x_v2
```

Create `.env` in the repository root:

```env
POSTGRES_PASSWORD=change-me
```

Create `server/.env` from the example:

```bash
cp server/.env.example server/.env
```

The password in `DATABASE_URL` must match the root `.env`.

### Run

```bash
docker compose up -d db
cd server
npm ci
npm run db:migrate
npm run dev          # http://localhost:4000/api/v1
```

Check it with:

```bash
curl http://localhost:4000/api/v1/categories
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start with reload |
| `npm run build` | Compile to `dist/` |
| `npm run start` | Run the compiled server |
| `npm run typecheck` | Type check |
| `npm run format` | Format with Prettier |
| `npm run test` | Run Vitest (no test files yet) |
| `npm run lint` | ESLint (needs a config file) |
| `npm run db:migrate` | Apply migrations |
| `npm run db:generate` | Generate a migration |
| `npm run db:studio` | Open Drizzle Studio |

## Environment variables

| Variable | Default | Description |
| --- | --- | --- |
| `DATABASE_URL` | required | PostgreSQL connection string |
| `CORS_ORIGINS` | required | Allowed origins, comma separated |
| `NODE_ENV` | `development` | `development`, `test` or `production` |
| `PORT` | `4000` | HTTP port |
| `EMAIL_PROVIDER` | `console` | Only `console` is supported |
| `SESSION_COOKIE_NAME` | `sid` | Session cookie name |
| `SESSION_TTL_HOURS` | `168` | Session lifetime |
| `COOKIE_SECURE` | `true` | Use `false` for local HTTP |
| `TRUST_PROXY` | `false` | `true` behind a reverse proxy |
| `LOG_LEVEL` | `info` | Pino log level |

### `.env.example`

```env
NODE_ENV=development
PORT=4000
DATABASE_URL=postgres://stockx:change-me@localhost:5433/stockx
CORS_ORIGINS=http://localhost:3000,http://localhost:3001
SESSION_COOKIE_NAME=sid
SESSION_TTL_HOURS=168
COOKIE_SECURE=false
TRUST_PROXY=false
LOG_LEVEL=info
```

## API reference

Base path: `/api/v1`. **User** means a signed-in session; **Admin** means the `admin` role.

### Auth

| Method | Route | Body | Access |
| --- | --- | --- | --- |
| POST | `/auth/register/send-code` | `email` | Public |
| POST | `/auth/register/verify-code` | `email`, `code` | Public |
| POST | `/auth/register` | `name`, `email`, `password`, `verificationToken` | Public |
| POST | `/auth/login` | `email`, `password` | Public |
| POST | `/auth/logout` | none | Public |
| GET | `/auth/me` | none | User |

### Catalog

| Method | Route | Purpose | Access |
| --- | --- | --- | --- |
| GET | `/categories` | List categories | Public |
| GET | `/categories/:slug` | One category | Public |
| POST | `/categories` | Create | Admin |
| PATCH | `/categories/:id` | Update | Admin |
| DELETE | `/categories/:id` | Delete | Admin |
| GET | `/products` | List products | Public |
| GET | `/products/:slug` | Details and market data | Public |
| POST | `/products` | Create | Admin |
| PATCH | `/products/:id` | Update | Admin |
| DELETE | `/products/:id` | Delete | Admin |

Product list parameters: `page`, `limit` (max 100), `search`, `category`, `brand`, `section`, `featured`, `minPrice`, `maxPrice`, `sortBy` (`createdAt`, `name`, `retailPrice`), `order` (`asc`, `desc`).

### Listings, bids and watchlist

| Method | Route | Purpose | Access |
| --- | --- | --- | --- |
| POST | `/listings` | Create (`productId`, `askPrice`, `size`, `expiresAt?`) | User |
| GET | `/listings/me` | Own listings | User |
| PATCH | `/listings/:id` | Update price or expiry | User |
| POST | `/listings/:id/cancel` | Cancel | User |
| POST | `/bids` | Create (`productId`, `bidPrice`, `size`, `expiresAt?`) | User |
| GET | `/bids/me` | Own bids | User |
| GET | `/bids/:id` | One of own bids | User |
| PATCH | `/bids/:id` | Update price or expiry | User |
| POST | `/bids/:id/cancel` | Cancel | User |
| GET | `/watchlist` | List | User |
| POST | `/watchlist` | Add (`productId`) | User |
| DELETE | `/watchlist/:productId` | Remove | User |

Money is sent as a string, for example `"180.00"`.

### Users and administration

| Method | Route | Purpose | Access |
| --- | --- | --- | --- |
| PATCH | `/users/me` | Update `name` or `image` | User |
| GET | `/users` | List and search | Admin |
| GET | `/users/:id` | One user | Admin |
| PATCH | `/users/:id/role` | Change role | Admin |
| GET | `/admin/overview` | Dashboard metrics | Admin |

### Response format

Success (`meta` appears on paginated lists):

```json
{
  "success": true,
  "data": [],
  "meta": { "page": 1, "limit": 20, "total": 0, "totalPages": 1 }
}
```

Error:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed",
    "details": [{ "path": "body.email", "message": "Invalid email address" }]
  }
}
```

### Rate limits

| Scope | Limit per IP |
| --- | --- |
| All requests | 300 per minute |
| Register, send code, verify code, login (combined) | 10 per 15 minutes |

## Database

PostgreSQL, with tables defined in `src/db/schema`.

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

| Table | Notes |
| --- | --- |
| `users` | Unique email; role `customer` or `admin` |
| `sessions` | Stores a hash of the session token |
| `email_verification_codes` | Hashed codes and tokens |
| `products`, `categories` | Unique slugs; categories can nest |
| `listings` | `active`, `sold`, `cancelled`, `expired` |
| `bids` | `active`, `matched`, `cancelled`, `expired` |
| `orders`, `order_items` | `pending`, `paid`, `shipped`, `completed`, `cancelled` |
| `watchlist` | One entry per user and product |
| `notifications` | Per-user feed |

After changing a schema:

```bash
npm run db:generate
npm run db:migrate
```

## Authentication and authorization

### Registration
1. `send-code` creates a 6-digit code. In development it is **printed in the logs**, not emailed.
2. `verify-code` returns a verification token.
3. `register` creates the account and signs the user in.

Codes last 10 minutes, allow 5 attempts, and can be resent after 60 seconds, up to 5 per hour.

### Sessions
The API issues a random token in an HTTP-only, `SameSite=Lax` cookie and stores only its SHA-256 hash. Expired sessions are purged hourly.

### Authorization
`authenticate` loads the user from the cookie, then `authorize(role)` checks the role.

### First admin

```bash
docker compose exec db psql -U stockx -d stockx \
  -c "UPDATE users SET role = 'admin' WHERE email = 'you@example.com';"
```

## Deployment

### Docker Compose

From the repository root:

```bash
docker compose up --build
```

The `migrate` service applies migrations, then `server` starts on port 4000.

### Manual

```bash
npm ci
npm run db:migrate
npm run build
NODE_ENV=production npm run start
```

In production, serve over HTTPS, set `COOKIE_SECURE=true`, list only your real origins in `CORS_ORIGINS`, and set `TRUST_PROXY=true` behind a proxy.

### Vercel

The root `vercel.json` defines this app as an Express service under `/api/*`. This setup has not been verified, and there is no confirmed public URL.

## Known issues

- **Registration rejects new emails:** the existing-account check in `sendCode` is inverted.
- **Orders are not created:** the matching service is never called.
- **Order and notification endpoints are unavailable:** their routes are not mounted.
- **No API docs page:** the Swagger router is not mounted.
- `npm run lint` fails without an ESLint configuration.

## Future improvements

These are proposals, not existing features.

- Run matching when a listing or bid is created or updated
- Enable order and notification routes
- Real email delivery
- Payments
- Publish the OpenAPI documentation
- Automated tests and CI
- A health check endpoint

## Author

**R.Sokheng**

- GitHub: [@HENG148](https://github.com/HENG148)
- Repository: [stock_x_v2](https://github.com/HENG148/stock_x_v2)
