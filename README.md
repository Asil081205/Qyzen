# Qyzen Software Solutions

The Qyzen company website, built with React and Vite.

## Run locally

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

The contact form API is available from the Vite development server at `/api/contact`.
To enable email delivery, set `SMTP_USER` and `SMTP_APP_PASSWORD` in `.env.local`.
Use an App Password generated for the Gmail account in `SMTP_USER`; never commit
the password. See [EMAIL_SETUP.md](./EMAIL_SETUP.md) for setup details.

## Build

```powershell
npm run build
```

For Vercel deployments, configure `SMTP_USER` and `SMTP_APP_PASSWORD` as project
environment variables. The production contact endpoint is `api/contact.js`.
