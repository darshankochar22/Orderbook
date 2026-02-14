# Order Book Exchange · Frontend

Backpack-style trading UI for the order-book API.

## Run

1. Start the backend (from repo root):
   ```bash
   cargo run
   ```
2. Start the frontend:
   ```bash
   cd frontend && npm install && npm run dev
   ```
3. Open http://localhost:5173 (or the URL Vite prints).

## Env

- `VITE_API_URL` — API base URL (default: `http://127.0.0.1:8080`). Set in `.env` if your backend runs elsewhere.

## Features

- **Order book** — Live depth (bids/asks) with spread, updated every second.
- **Place order** — Buy/Sell tabs, price, quantity, user ID; places order via `POST /order`.
- **Open orders** — List of placed orders with Cancel via `DELETE /order`.
