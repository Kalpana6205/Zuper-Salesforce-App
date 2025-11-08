# Zuper-like Salesforce App (React + Salesforce)

## What is included
- React frontend (Login, Dashboard, Jobs list, Job creation form, Technicians list)
- Salesforce integration service (OAuth redirect flow + REST query examples)
- Tailwind-ready CSS imports (you need to install Tailwind locally if desired)
- `.env.example` with required environment variables

## Setup (in VS Code)
1. Copy `.env.example` to `.env` and fill values (CLIENT_ID, REDIRECT_URI, LOGIN_URL, API_VERSION).
2. Run `npm install`
3. Run `npm start`
4. Open `http://localhost:3000` and click *Login with Salesforce*

Note: Replace `yourInstance.salesforce.com` in `src/services/salesforceService.js` with your org instance URL after first login or adapt logic to extract instance URL from OAuth response.