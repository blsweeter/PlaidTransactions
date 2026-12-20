# Project Structure

plaid-app/
├── .env                        # Credentials (never commit this)
├── docker-compose.yml          # Spins up backend + frontend together
├── data/                       # Excel output files written here (auto-created)
│
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── app.py                  # Flask server (Plaid API + transaction logic)
│
└── frontend/
    ├── Dockerfile
    ├── package.json
    └── src/
        └── App.jsx             # React app with Plaid Link button

# How to run
1. Fill in .env with your real Plaid credentials
2. docker-compose up --build  (Install docker if not found)
3. Open http://localhost:3000 (or http://<server-ip>:3000 from another machine)
   - Browsing by hostname (Tailscale MagicDNS name, Caddy domain)? Put
     `ALLOWED_HOSTS=name1,name2` in `production/.env` (next to docker-compose.yml),
     otherwise Vite answers "Blocked request".
   - The backend is not exposed; the frontend proxies `/api` to it.
4. Click "Connect Bank" → complete Plaid Link flow
5. Click "Fetch Transactions" → Excel file saved to ./data/transactions.xlsx
