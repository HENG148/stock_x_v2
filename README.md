# StockX v2

A full-stack marketplace for sneakers, apparel and collectibles, where sellers list asks and buyers place bids. It has a customer storefront, an admin panel and a REST API.

> **Status:** in development. Buying and selling are not complete end to end. See [Known issues](#known-issues).

## Contents

- [Applications](#applications)
- [Features](#features)
- [User roles](#user-roles)
- [How trading works](#how-trading-works)
- [Tech stack](#tech-stack)
- [Screenshots](#screenshots)
- [Architecture](#architecture)
- [Request flows](#request-flows)
- [Project structure](#project-structure)
- [Quick start](#quick-start)
- [Local development](#local-development)
- [Environment variables](#environment-variables)
- [API](#api)
- [Database](#database)
- [Authentication and authorization](#authentication-and-authorization)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Known issues](#known-issues)
- [Roadmap](#roadmap)
- [Author](#author)

## Applications

| App | Description | Port | Documentation |
| --- | --- | --- | --- |
| Client | Customer storefront | 3000 | [client/README.md](client/README.md) |
| Admin | Dashboard and product management | 3001 | [admin/README.md](admin/README.md) |
| Server | REST API | 4000 | [server/README.md](server/README.md) |

## Features

| Feature | API | Web app |
| --- | --- | --- |
| Registration, login, logout | Yes | Yes |
| Product browsing, search and filters | Yes | Yes |
| Watchlist | Yes | Toggle only |
| Product create and edit | Yes | Admin |
| Product delete, category and user management | Yes | No |
| Dashboard metrics | Yes | Admin |
| Listings and bids | Yes | No |
| Orders and matching | Code only, not connected | No |
| Notifications | Code only, not connected | No |

### Storefront

- Home page with banner, recommended and trending products, and popular brands
- Category and subcategory browsing, search, brand filter and sorting
- 24 products per page, with filters kept in the URL
- Product page with lowest ask, highest bid and last sale
- Size selector: US men's, US women's, UK, CM, KR and EU
- A to Z brand directory
- Three-step registration with an email code

### Admin panel

- Revenue for the current month, plus order, product and customer counts
- Product list, 20 per page, with search by name, brand or SKU
- Create and edit products
- Placement in Recommended, Trending or New arrivals

### API

- Validated input and a consistent response format
- Ownership checks on listings and bids
- Self-match prevention between a user's own bids and asks
- Hourly cleanup of expired sessions, listings and bids
- Rate limiting, security headers and a CORS allow list

### Completion

| Feature | API | Web app |
| --- | --- | --- |
| Registration, login, logout | Yes | Yes |
| Product browsing, search and filters | Yes | Yes |
| Watchlist | Yes | Toggle only |
| Product create and edit | Yes | Admin |
| Product delete, category and user management | Yes | No |
| Dashboard metrics | Yes | Admin |
| Listings and bids | Yes | No |
| Orders and matching | Code only, not connected | No |
| Notifications | Code only, not connected | No |

## User roles

| Action | Visitor | Customer | Admin |
| --- | --- | --- | --- |
| Browse products and categories | Yes | Yes | Yes |
| Keep a watchlist | No | Yes | Yes |
| Manage own listings and bids (API) | No | Yes | Yes |
| Use the admin panel | No | No | Yes |
| Manage products and categories | No | No | Yes |
| Manage user roles (API) | No | No | Yes |

## How trading works

| Term | Meaning |
| --- | --- |
| Listing (ask) | The lowest price a seller accepts for one size |
| Bid | The highest price a buyer pays for one size |
| Order | A trade between a buyer and a seller |

The matching logic is written but **not yet called**, so no orders are created today. As designed:

1. A new bid looks for a suitable ask on the same product and size. The trade uses the ask price.
2. A new ask looks for a suitable bid. The trade uses the bid price.
3. The match creates an order and notifies both users.

Planned order lifecycle, with who may make each change:

```mermaid
stateDiagram-v2
    [*] --> pending
    pending --> paid: admin
    pending --> cancelled: buyer, seller, admin
    paid --> shipped: seller, admin
    paid --> cancelled: admin
    shipped --> completed: buyer, admin
    completed --> [*]
    cancelled --> [*]
```

## Tech stack

| Area | Technology |
| --- | --- |
| Language | TypeScript |
| Frontend | Next.js 16, React 19, Tailwind CSS 4, shadcn, TanStack Query |
| Backend | Node.js 22, Express 5, Zod, Pino |
| Database | PostgreSQL 16, Drizzle ORM |
| Authentication | Server-side sessions, HTTP-only cookie, Argon2id |
| Tooling | Docker Compose, ESLint, Prettier, Vercel configuration |

## Screenshots

No screenshots yet.

## Architecture

```mermaid
flowchart LR
    U[Shopper] --> C[Client<br/>Next.js :3000]
    AD[Admin user] --> A[Admin<br/>Next.js :3001]
    U -->|REST + cookie| S[Server<br/>Express :4000]
    AD -->|REST + cookie| S
    C -->|server-side requests| S
    S --> D[(PostgreSQL)]
```

Both web apps use the same API under `/api/v1`. Only the server talks to the database.

Inside the server, each request passes through these layers:

```
middleware → route (auth, validation) → controller → service → repository → PostgreSQL
```

The web apps follow a similar path:

```
page → component → hook (TanStack Query) → service → API client
```

## Request flows

### Registration

```mermaid
sequenceDiagram
    actor U as User
    participant C as Client
    participant S as Server
    participant D as Database
    U->>C: Name and email
    C->>S: POST /auth/register/send-code
    S->>D: Store hashed code
    S-->>U: Code (printed in server logs)
    U->>C: Enter code
    C->>S: POST /auth/register/verify-code
    S-->>C: Verification token
    U->>C: Password
    C->>S: POST /auth/register
    S->>D: Create user and session
    S-->>C: Session cookie
```

### Publishing a product

```mermaid
sequenceDiagram
    actor A as Admin
    participant P as Admin panel
    participant S as Server
    participant D as Database
    A->>P: Fill in product form
    P->>S: POST /products
    S->>S: Check session, role and input
    S->>D: Insert product with unique slug
    S-->>P: Created product
```

## Project structure

```
stock_x_v2/
├── client/              # storefront (Next.js)
├── admin/               # admin panel (Next.js)
├── server/              # API, schema and migrations (Express)
├── docker-compose.yml   # full local stack
└── vercel.json          # Vercel services and rewrites
```

| Folder | Contents |
| --- | --- |
| `client/src/app` | Storefront routes |
| `client/src/features` | auth, brand, categories, products, watchlist |
| `admin/src/app` | Login and guarded panel routes |
| `admin/src/features` | admin, auth, categories, overview, products |
| `server/src/modules` | One folder per domain |
| `server/src/db` | Schema and migrations |
| `server/src/middlewares` | Authentication, roles, validation, rate limits, errors |

## Quick start

Requires Git and Docker with Docker Compose.

```bash
git clone https://github.com/HENG148/stock_x_v2.git
cd stock_x_v2
echo "POSTGRES_PASSWORD=change-me" > .env
cp server/.env.example server/.env
docker compose up --build
```

| Service | URL |
| --- | --- |
| Client | http://localhost:3000 |
| Admin | http://localhost:3001 |
| API | http://localhost:4000/api/v1 |
| PostgreSQL | `localhost:5433` |

Migrations run automatically before the API starts.

## Local development

Requires Node.js 22. Set up the environment files below, then start the database and API:

```bash
docker compose up -d db
cd server
npm ci
npm run db:migrate
npm run dev
```

In a second terminal:

```bash
cd client
npm ci
npm run dev
```

In a third terminal:

```bash
cd admin
npm ci
npm run dev -- -p 3001
```

### Sample data

The repository has no seed script. Create an admin account, add categories through `POST /api/v1/categories`, then add products in the admin panel.

### Scripts

| Command | client | admin | server |
| --- | --- | --- | --- |
| `npm run dev` | Yes | Yes | Yes |
| `npm run build` | Yes | Yes | Yes |
| `npm run start` | Yes | Yes | Yes |
| `npm run lint` | Yes | Yes | Needs a config file |
| `npm run typecheck` | No | No | Yes |
| `npm run db:migrate` | No | No | Yes |
| `npm run db:studio` | No | No | Yes |

## Environment variables

| File | Variable | Example |
| --- | --- | --- |
| `.env` | `POSTGRES_PASSWORD` | `change-me` |
| `server/.env` | `DATABASE_URL` | `postgres://stockx:change-me@localhost:5433/stockx` |
| `server/.env` | `CORS_ORIGINS` | `http://localhost:3000,http://localhost:3001` |
| `client/.env.local` | `NEXT_PUBLIC_API_URL` | `http://localhost:4000` |
| `client/.env.local` | `API_URL` | `http://localhost:4000` |
| `admin/.env.local` | `NEXT_PUBLIC_API_URL` | `http://localhost:4000` |

All server options are listed in the [server documentation](server/README.md#environment-variables). Never commit real `.env` files.

## API

Base path: `/api/v1`. **User** means signed in; **Admin** means the `admin` role.

| Method | Route | Access |
| --- | --- | --- |
| POST | `/auth/register/send-code`, `/auth/register/verify-code`, `/auth/register` | Public |
| POST | `/auth/login`, `/auth/logout` | Public |
| GET | `/auth/me` | User |
| PATCH | `/users/me` | User |
| GET | `/users`, `/users/:id` | Admin |
| PATCH | `/users/:id/role` | Admin |
| GET | `/categories`, `/categories/:slug` | Public |
| POST, PATCH, DELETE | `/categories`, `/categories/:id` | Admin |
| GET | `/products`, `/products/:slug` | Public |
| POST, PATCH, DELETE | `/products`, `/products/:id` | Admin |
| GET, POST | `/listings/me`, `/listings` | User |
| PATCH, POST | `/listings/:id`, `/listings/:id/cancel` | User |
| GET, POST | `/bids/me`, `/bids/:id`, `/bids` | User |
| PATCH, POST | `/bids/:id`, `/bids/:id/cancel` | User |
| GET, POST, DELETE | `/watchlist`, `/watchlist/:productId` | User |
| GET | `/admin/overview` | Admin |

Example:

```bash
curl "http://localhost:4000/api/v1/products?brand=Nike&sortBy=retailPrice&order=asc&limit=6"
```

```json
{
  "success": true,
  "data": [],
  "meta": { "page": 1, "limit": 6, "total": 0, "totalPages": 1 }
}
```

Errors return `success: false` with an `error` object holding `code` and `message`. Request bodies and parameters are described in the [server documentation](server/README.md#api-reference).

## Database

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

| Table | Key columns |
| --- | --- |
| `users` | `email` (unique), `role` |
| `sessions` | hashed token, expiry |
| `email_verification_codes` | `email`, `code_hash`, `attempts`, `expires_at` |
| `products` | `slug`, `sku` (unique), `retail_price`, `section`, `is_featured` |
| `categories` | `slug` (unique), `parent_id` |
| `listings` | `ask_price`, `size`, `status` |
| `bids` | `bid_price`, `size`, `status` |
| `orders` | `buyer_id`, `seller_id`, `total`, `status` |
| `order_items` | `product_id`, `quantity`, `price`, `size` |
| `watchlist` | user and product |
| `notifications` | `type`, `title`, `is_read` |

Migrations are in `server/src/db/migrations`.

## Authentication and authorization

Users verify their email with a code, then sign in with a session cookie. There are two roles, `customer` and `admin`, and the API enforces them.

To make an account an admin:

```bash
docker compose exec db psql -U stockx -d stockx \
  -c "UPDATE users SET role = 'admin' WHERE email = 'you@example.com';"
```

The registration code is printed in the server logs (`docker compose logs server`).

| Security measure | Detail |
| --- | --- |
| Password storage | Argon2id |
| Session token | Only a hash is stored |
| Cookie | HTTP-only, `SameSite=Lax`, 7 days by default |
| Verification code | 10 minutes, 5 attempts, 5 sends per hour |
| Rate limits | 300 requests per minute; 10 auth attempts per 15 minutes |

## Deployment

Docker Compose builds all three apps and the database.

`vercel.json` routes `/api/*` to the server, `/admin` to the admin app and everything else to the client. This has not been verified, and there is no confirmed public URL.

### Production checklist

- Serve over HTTPS and set `COOKIE_SECURE=true`
- Set `CORS_ORIGINS` to your real domains only
- Set `TRUST_PROXY=true` behind a reverse proxy
- Set `NODE_ENV=production`
- Build the web apps with the public API address
- Use a strong database password
- Add a real email provider; codes are currently only logged
- Fix the [known issues](#known-issues)

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Compose asks for `POSTGRES_PASSWORD` | Add it to the root `.env` |
| `server/.env` not found | Copy `server/.env.example` |
| Database connection refused | Run `docker compose up -d db`; the host port is `5433` |
| CORS error | Add the web app origin to `CORS_ORIGINS` |
| Login does not persist locally | Set `COOKIE_SECURE=false` |
| "Too many attempts" | Wait 15 minutes |
| Port already in use | Stop the other process on 3000, 3001, 4000 or 5433 |

## Known issues

- New email addresses cannot register: the existing-account check is inverted.
- Product pages can fail under Docker because server-side rendering calls `localhost:4000`.
- Orders are never created, because matching is not called.
- Some menu links lead to pages that do not exist.

## Roadmap

Proposed, not yet built:

- Connect matching, orders and notifications
- Buying and selling screens
- Real email delivery and payments
- Automated tests and CI
- Screenshots and a live demo

## Author

**R.Sokheng**: [@HENG148](https://github.com/HENG148)
