# QRIS Pay — Direct API (no simulation)

Homepage BuatQris public page shows example `POST /payments` and JSON body `{ "invoice_id": "INV-...", "amount": 125000, "method": "QRIS" }`. This app now sends a live server-side request to that path and displays QR fields if present in provider response.

## Setup
- `npm install`
- copy `.env.example` to `.env.local`
- set the account ID and a newly rotated secret token
- check provider dashboard/docs for exact auth header; defaults are `Authorization: Bearer`
- `npm run dev`

## Deploy Vercel
Add the same env vars in Vercel Project Settings → Environment Variables, then deploy.

## Important limitations
The public homepage documents the create endpoint example, but the complete response field names, auth header and payment-status endpoint/webhook signature details were not available on the public page accessed here. This app does not fabricate paid status. Validate response mapping and add signed webhook/status checking from provider's docs before using payment confirmation in production.

Rotate the API secret shared in chat. Never put it in browser/client code or public repository.
