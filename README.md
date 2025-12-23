# Smoke Shop — Full Stack E‑commerce Scaffold

This is a *ready-to-run* scaffold for a professional smoke-shop e-commerce application.
It contains a backend (Express + MongoDB) and a frontend (React + Vite).  
Features scaffolded:
- Seller signup + license image upload (multer)
- Customer signup with age (21+) check
- Product listing & product upload (seller)
- Basic order flow placeholder & checkout page (Stripe placeholder)
- Payment provider placeholders (Stripe / PayPal / ApplePay)
- Bank details placeholder in seller onboarding
- Notification placeholder (console / nodemailer)
- Clear README with env variables and run steps

> **Important:** This scaffold is a starting point — it includes working endpoints and UI components,
but you must provide real API keys (Stripe), and run `npm install` in both folders.

## Quick start (Linux / macOS / WSL / Git Bash)
1. Unzip: `unzip ecom-smokeshop.zip`
2. Backend:
   - `cd ecom-smokeshop/backend`
   - create `.env` from `.env.example` and set `MONGO_URI` and `JWT_SECRET` (and `STRIPE_SECRET_KEY` for payments)
   - `npm install`
   - `npm run dev` (starts server on port 5000)
3. Frontend:
   - `cd ../frontend`
   - `npm install`
   - `npm run dev` (starts dev server on port 5173)
4. Open the frontend URL shown (http://localhost:5173).

## Notes & Next steps
- Stripe / PayPal integrations are scaffolded (placeholders). Add your API keys to `.env`.
- File uploads store in `backend/uploads/` (for demo). For production use S3 (or other secure storage).
- Replace console notifications with a real email/SMS provider.
- This project intentionally enforces age 21+ at signup on the frontend and backend.
- For production hardening: enable HTTPS, CORS restrictions, rate limiting, helmet, input validations, and legal checks.

Enjoy! — Generated scaffold
