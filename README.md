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
To enable email delivery, set `SMTP_USER` and `SMTP_APP_PASSWORD` in `.env.local`.
Use an App Password generated for the Gmail account in `SMTP_USER`; never commit
the password. See [EMAIL_SETUP.md](./EMAIL_SETUP.md) for setup details.

## Build

```powershell
npm run build
```

For Vercel deployments, configure `SMTP_USER` and `SMTP_APP_PASSWORD` as project
environment variables. The production contact and application endpoints are
`api/contact.js` and `api/application.js`.

The current Cloudflare Workers deployment serves the static site only. Direct
form submission there requires proxying `/api/contact` and `/api/application`
to Vercel or deploying the site and API together on Vercel.
