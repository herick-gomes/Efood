# Efood — Full Stack Food Delivery Demo

[![Efood integration](https://github.com/herick-gomes/Efood/actions/workflows/own-api.yml/badge.svg)](https://github.com/herick-gomes/Efood/actions/workflows/own-api.yml)

**[Live application](https://efood-kappa-three.vercel.app/)** · **[Django REST API](https://github.com/herick-gomes/efood-api)** · **[API documentation](https://efood-api-ten.vercel.app/api/docs/)**

A responsive food delivery demo built with **React, TypeScript, Django REST Framework and PostgreSQL (Neon)**. The project started as an EBAC front-end exercise and evolved into a full-stack portfolio application with a self-hosted API, user authentication, server-verified order totals and transactional stock control.

> **Portfolio-only checkout.** No real payment is charged, no card data is collected, and no delivery takes place. Restaurant and product listings are educational demonstration data.

## Screenshots & case study

Screenshots captured from the live Efood demo at desktop and mobile widths. These show the actual application, not a design mockup.

| Restaurant discovery | Original restaurant menu |
|:---:|:---:|
| ![Efood restaurant catalog](docs/images/efood-home-desktop.webp) | ![Bella Tavola Italiana menu](docs/images/efood-bella-desktop.webp) |

**Mobile preview**

<img src="docs/images/efood-home-mobile.webp" alt="Real screenshot of Efood restaurant catalog at a mobile viewport" width="280" />

**Read the case study:** [English](docs/CASE_STUDY.md) · [Português](docs/ESTUDO_DE_CASO.md) · [Portfolio/Upwork descriptions](docs/UPWORK_PORTFOLIO.md)

## The application

- Switch between English (EN-US, default), Brazilian Portuguese (PT-BR) and Spanish (ES). The preference is saved in the browser, and currency formatting remains BRL. Catalog content supplied by the API is preserved in its original language.

- Browse restaurants and their menus, see dish photographs, prices and details.
- Add dishes to a persistent cart powered by Redux Toolkit and `localStorage`.
- Enter a delivery address using Formik/Yup validation.
- Register an account or sign in with JWT authentication before ordering.
- Submit a **simulated** checkout: the backend computes the total, verifies product availability and reserves stock in a PostgreSQL transaction.
- Get an order identifier and server-confirmed total; receive clear feedback if a request fails.
- Use the same application on desktop, tablet and mobile.

The current portfolio dataset combines **six restaurants and 22 products from the original EBAC exercise** with **two additional fictional restaurants and four products** created for the API demonstration (8 restaurants / 26 products at the time the catalog was restored). Source photographs are linked from external providers and may change.

## How the frontend and backend work together

```mermaid
flowchart LR
    A["React + TypeScript\nRedux Toolkit"] -->|Catalog and JWT requests| B["Django REST Framework"]
    B -->|Transactions, orders, stock| C[("PostgreSQL\nNeon")]
    B -->|Validated order total and ID| A
```

**Frontend:** React 18, TypeScript, React Router, Redux Toolkit, Styled Components, Formik, Yup, React Input Mask and Create React App.

**Backend:** [Efood API](https://github.com/herick-gomes/efood-api) — Django REST Framework, Simple JWT, PostgreSQL, OpenAPI/Swagger and transactional checkout.

**Deployment:** frontend and backend on Vercel, database on Neon. GitHub Actions runs automated checks.

## Customer journey

1. Open a restaurant and review its dishes.
2. Add products from **one restaurant** to the cart.
3. Register or sign in using a demo account (authentication comes before the delivery address).
4. Complete the fictional delivery form or use the sample-data button; do not enter real addresses.
5. Confirm the simulated order, with no card information.
6. See the order number and final amount returned by the backend.

Successful orders clear the cart immediately, including when the confirmation is dismissed. The current checkout preserves its idempotency key for same-payload retries even when the drawer is closed. The cart currently represents one unit per selected product. The backend accepts orders from **one restaurant at a time**; mixing products from multiple restaurants in a single order produces a validation error. The API prices items independently of the displayed frontend estimate, preventing the client from choosing the charged amount. Stock changes are simulated for portfolio purposes, not real inventory fulfillment.

### Backend behaviors worth reviewing

The [API repository](https://github.com/herick-gomes/efood-api) documents JWT refresh rotation and logout, idempotency keys for checkout retries, stock locking and rollback, merchant-owned CRUD operations, order history, controlled status transitions and automated concurrency tests.

## Run locally

The React app expects a running backend configured as described in the [API README](https://github.com/herick-gomes/efood-api).

```bash
git clone https://github.com/herick-gomes/Efood.git
cd Efood
npm ci
```

Create `.env.local` using the example:

```text
REACT_APP_EFOOD_API_URL=http://127.0.0.1:8000/api/v1
```

Then start the app:

```bash
npm start
```

Open `http://localhost:3000`. The API must allow this origin via its CORS settings. The `REACT_APP_` prefix makes a variable public to browser code: **never put secrets in frontend environment variables**.

## Quality checks

```bash
CI=true npm test -- --watch=false
npm run build
```

Tests cover the Efood API mapping and key checkout UI states. The backend has a separate CI suite for authentication, order invariants, stock/concurrency behavior and permissions.

## Project layout

```text
src/
├── components/        # UI: cards, cart, delivery, account, confirmation
├── models/            # Restaurant and dish types
├── pages/             # Restaurant list and profile
├── services/efoodApi.ts
├── store/             # Redux Toolkit cart and persistence
├── utils/             # Category labels and shared helpers
└── routes.tsx
```

See [frontend integration details](docs/OWN_API.md) for authentication, error-handling and checkout limitations.

## Background and credits

The restaurant descriptions and images originally came from the [EBAC Efood exercise API](https://api-ebac.vercel.app/api/efood/restaurantes); they have been imported into the project's PostgreSQL catalog for educational demonstration. Newer demo restaurants are fictional. Image links remain externally hosted. Their reuse rights should be checked before any commercial use.

Built and extended as a full-stack learning and portfolio project. For a real ordering business, additional security, verified user accounts, payment-provider webhooks, operational monitoring, backups and delivery logistics would be necessary.

**Author:** [Herick Gomes](https://github.com/herick-gomes)
