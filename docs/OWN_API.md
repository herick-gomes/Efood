# Frontend ↔ Django API integration

The published [Efood frontend](https://efood-kappa-three.vercel.app/) uses the project's own [Django REST API](https://github.com/herick-gomes/efood-api) at `https://efood-api-ten.vercel.app/api/v1`. The frontend is deployed to Vercel and the PostgreSQL database is hosted on Neon.

## Catalog

The backend's `GET /api/v1/legacy/restaurantes/` and `GET /api/v1/legacy/restaurantes/{id}/` endpoints preserve the restaurant and dish response shapes expected by the original React components. The data now includes the six original EBAC restaurants restored into Neon, alongside two fictional API demo restaurants. The SQL restoration and repeatable Django import are documented in the [API repository](https://github.com/herick-gomes/efood-api/blob/main/docs/IMPORT_EBAC.md).

The demo catalog does not contain verified user reviews. Restaurants without real rating data do not display fabricated ratings. Missing demo food photos use a local illustration or an explicitly configured illustrative image.

## Simulated checkout

1. Add dishes from one restaurant to the cart.
2. Register or sign in before entering fictional delivery details. JWT access/refresh tokens are kept **in memory**, not in `localStorage`; refreshing the page requires authentication again.
3. Enter fictional delivery details, then review the simulated order. The frontend rotates the refresh token before checkout and supplies a fresh UUID `Idempotency-Key` for each checkout intent.
4. The backend validates restaurant ownership of the products, stock availability and delivery information, computes totals on the server, records the order and decrements the available demo stock.
5. The frontend shows the total and order ID returned by the API.

No real card details are requested or submitted. Orders are portfolio demonstrations only; no real payment or delivery exists. The cart currently holds one unit per product; mixing items from different restaurants results in a validation error because the backend intentionally requires one restaurant per order.

## Local configuration

Set `REACT_APP_EFOOD_API_URL` to the backend origin plus `/api/v1`. Configure the backend to allow the precise frontend origin in `CORS_ALLOWED_ORIGINS`, with credentials/secrets stored **only** in the backend environment. The source `.env.example` illustrates the frontend configuration.

## Testing

```bash
npm ci
CI=true npm test -- --watch=false
npm run build
```

Verify registration, logout, simulated order confirmation, original menu image loading, retry error messages and responsive mobile layouts. For backend-specific tests, refer to its [README](https://github.com/herick-gomes/efood-api).
