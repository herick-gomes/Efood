# Efood — Full-Stack Food Delivery Case Study

**Role:** personal full-stack development project · **Frontend:** React + TypeScript · **Backend:** Python + Django REST Framework · **Database:** PostgreSQL on Neon · **Hosting:** Vercel

**[Try the live demo](https://efood-kappa-three.vercel.app/)** · **[Frontend repository](https://github.com/herick-gomes/Efood)** · **[Backend repository](https://github.com/herick-gomes/efood-api)** · **[Versão em português](ESTUDO_DE_CASO.md)**

> Educational portfolio demonstration. Restaurants are sample data, checkout and payment approval are simulated, and no actual orders are delivered.

![Real screenshot of the Efood restaurant catalog](images/efood-home-desktop.webp)
*Live deployment: restaurant discovery on desktop.*

## The challenge

The starting point was an EBAC React frontend exercise that displayed restaurant menus from a third-party course API. It demonstrated a usable interface, but the application did not own its backend or transactional ordering logic. I wanted to expand that same application, **without discarding its existing restaurant catalog**, into a working frontend-to-backend integration.

The core engineering questions were: how to authenticate customers, ensure totals and stock cannot be chosen by a browser, prevent double-ordering during network retries, and retain the earlier UI and data while introducing a new API.

## The solution

I integrated the React/TypeScript interface with a new Django REST API backed by PostgreSQL. Users can explore menus, add products to a cart, sign in or register, provide a fictional delivery address and submit a simulated order. Django validates inputs, calculates order prices, persists the order and reserves demo inventory in a transaction.

The earlier six EBAC restaurants (22 products) were imported into the new database **in addition to** the two newer demo restaurants (4 products), yielding a catalog of **eight restaurants and 26 products at the time of the migration**. A repeatable, non-destructive import preserves existing orders and stock.

![Real screenshot of the Bella Tavola Italiana restaurant menu](images/efood-bella-desktop.webp)
*Restored menu from the original project, now served by our own Django API.*

### Mobile responsiveness

<img src="images/efood-home-mobile.webp" alt="Real Efood catalog screenshot at mobile viewport width" width="280" />

*The same published application adapts to a narrow mobile screen.*

## Architecture and technologies

| Layer | Technology | Responsibility |
|---|---|---|
| Web UI | React 18, TypeScript, React Router, Styled Components | Responsive restaurant catalog, forms, cart, confirmation |
| Client state | Redux Toolkit and browser localStorage | Cart persistence |
| Forms | Formik and Yup | Delivery data and client-side feedback |
| API | Django REST Framework | Catalog, accounts, permissions, orders |
| Authentication | Simple JWT | Customer login, refresh-token rotation and revocation |
| Persistence | PostgreSQL on Neon | Restaurants, products, order history and stock |
| Delivery of software | Vercel + GitHub Actions | Hosted frontend/API and automated checks |

**Request flow:** Browser → React UI → Django REST API → Neon PostgreSQL → validated response to React. The server is the authority for prices, order status and stock.

## What I implemented

- **Preserved the original product experience:** restaurant pages, menus, photographs and existing frontend behaviors.
- **Extended to full stack:** integrated catalog, user authentication, simulated checkout and persisted orders.
- **Protected ordering logic:** server-calculated totals, one restaurant per order, atomic stock updates and explicit error handling.
- **Made retries safer:** an idempotency key prevents repeated checkout submissions from creating duplicate orders or double-decrementing inventory.
- **Restored original data without overwriting newer records:** automated Django/SQL import with dry-run, insert-if-missing safeguards and tests.
- **Refined UX and accessibility:** mobile/desktop layout, compact sticky restaurant navigation, login before delivery, Portuguese messaging and checkout that stays open while navigating the steps.
- **Added verification:** frontend unit/integration tests and backend tests covering permissions, authentication, stock, retries and concurrency scenarios.

## Verification

The original restaurant catalog was confirmed on the production site and the public catalog endpoint returned **8 restaurants / 26 menu items** following the migration. A simulated order from an original restaurant was manually completed through the UI and confirmed by the API. GitHub Actions checked the frontend builds/tests and Django ran its own CI suite.

These are functional demonstrations, **not** performance benchmarks, a claim of customer adoption or certification as a production payment system.

## Scope and limitations

This is a demonstration app, not a commercial delivery service. There is **no real card collection, payment processing or delivery**. It has no customer email verification or recovery flow. The demo images are externally hosted; the original course data and assets should be checked for usage permissions before commercial reuse. Rate limiting and monitoring would need further work for a real customer-facing service.

## Explore the work

- **[Live demo](https://efood-kappa-three.vercel.app/)** — browse restaurants, inspect dishes, and try a simulated checkout using a demo account.
- **[Frontend source](https://github.com/herick-gomes/Efood)** — React UI, Redux cart, forms, checkout flow and tests.
- **[Backend source](https://github.com/herick-gomes/efood-api)** — REST endpoints, authentication, order invariants, stock transactions and tests.
- **[API docs](https://efood-api-ten.vercel.app/api/docs/)** — endpoint exploration.
- **[Technical integration notes](OWN_API.md)** — API mapping and frontend checkout details.

**Author:** [Herick Gomes](https://github.com/herick-gomes). Designed and implemented as a learning and portfolio project, not commissioned client work.
