# Azad Farms Demo

Frontend-only presentation concept for Azad Farms.

## Run

```powershell
npm install
npm run dev
```

## Build and deploy

```powershell
npm run build
npm run deploy
```

The Cloudflare Pages/Workers asset deployment is configured in `wrangler.jsonc` with the exact demo name and compatibility date.

## Demo behavior

`src/config.js` sets `DEMO_MODE = true`. WhatsApp actions stay in local previews; forms and the owner demo store sample data only in this browser's `localStorage`, with visible errors if a save fails. Availability is illustrative, not live inventory, and delivery coverage is to be confirmed. The demo does not send messages, email, payments or connect to a backend.
