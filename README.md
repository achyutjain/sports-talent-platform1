# Sports Talent Platform — MVP (Frontend + Backend + ML)

This repository is a runnable MVP of the Sports Talent Identification & Progress Tracking platform.

## Quick Start (Docker, recommended)

1) Copy `.env.example` to `.env` and set `ENCRYPTION_KEY_BASE64` (32-byte base64 key).
```bash
cp .env.example .env
# Generate a 32-byte base64 key:
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```
2) Run:
```bash
docker-compose up --build
```
3) Open:
- Frontend: http://localhost:5173
- Backend: http://localhost:4000/health
- ML: http://localhost:8000/health

### Demo Flow
- Frontend -> Record Drill page -> submit (e.g., run = 12 seconds)
- Backend receives and calls ML `/analyze`
- ML returns normalized score + recommendation
- Backend stores drill to Postgres and returns to UI

## Local Dev (without Docker)

- **DB**: Start local Postgres and set `DATABASE_URL` in `.env`
- **Backend**:
  ```bash
  cd backend
  npm install
  npx prisma db push
  npm run dev
  ```
- **ML**:
  ```bash
  cd ml
  pip install -r requirements.txt
  uvicorn app.main:app --reload
  ```
- **Frontend**:
  ```bash
  cd frontend
  npm install
  npm run dev
  ```

## Notes
- This is an MVP scaffold: minimal auth demo in place; add roles/permissions for production.
- Aadhaar/ID is encrypted at rest using AES-256-GCM (key from `ENCRYPTION_KEY_BASE64`).
