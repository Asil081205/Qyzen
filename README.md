# Qyzen Software Solutions

The Qyzen company website, built with React and Vite.

## Run locally

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Service CTAs open a dedicated `/project-enquiry?service=...` form tailored to
that service; general contact remains at `/contact`. Enquiries submit to `/api/contact`.
Job and internship applications submit applicant details and a resume to
`/api/application`; job applications also accept an optional cover letter.
To enable email delivery, configure Gmail API OAuth credentials in `.env.local`.
Keep these credentials private and never commit them. See
[EMAIL_SETUP.md](./EMAIL_SETUP.md) for setup details.

## Build

```powershell
npm run build
```

## Deploy the email API to Render

Create a **Web Service** from this GitHub repository on Render. Set:

- Build command: `npm ci`
- Start command: `npm start`
- Health check path: `/healthz`

In the Render service's Environment settings, add `GMAIL_OAUTH_CLIENT_ID`,
`GMAIL_OAUTH_CLIENT_SECRET`, `GMAIL_OAUTH_REFRESH_TOKEN`, and
`ALLOWED_ORIGINS`. Set `ALLOWED_ORIGINS` to the exact website origin, for example
`https://qyzensoftwaresolutions.info-qyzen.workers.dev` (no trailing slash).
Use comma-separated origins if the site has more than one production hostname.
These Gmail OAuth credentials must be authorized by `info.qyzen@gmail.com` and
stay only in Render's environment settings. Gmail API uses HTTPS, so it works
with Render Free, unlike direct SMTP.

The frontend currently targets `https://qyzen.onrender.com` by default. If the
Render service URL changes, set `VITE_API_BASE_URL` to the new base URL in the
Cloudflare site's **build** environment and rebuild/redeploy the static site.
This keeps the website on Cloudflare while sending API requests to Render. The
API handlers are `api/contact.js` and `api/application.js`; `server.js` exposes
them as a Render-compatible web service.

The local Vite development server continues to serve the API routes itself, so
leave `VITE_API_BASE_URL` blank for local development. Local email delivery
also requires the Gmail OAuth variables in `.env.local`.
