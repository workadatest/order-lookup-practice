# order-lookup

Small order lookup API for a demo shop (fake data only).

| Endpoint | What it does |
|---|---|
| `GET /orders/:id` | One order as JSON |
| `GET /summary` | Order count, count by status, total revenue |
| `GET /search?q=` | Orders whose id matches `q` |

```bash
npm ci
npm test
npm start   # http://localhost:3000
```
