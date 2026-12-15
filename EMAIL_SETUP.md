# Email setup

Service enquiries, job applications, and internship applications are sent through
Gmail SMTP to `info.qyzen@gmail.com`. SMTP credentials stay on the server and
are never included in the browser bundle.

The service enquiry form collects service-specific project goals, timing, budget
where relevant, and an optional existing website or product link. Job
applications include the selected role, contact details, resume, and optional
cover letter. Internship applications include the applicant's college,
interested domain, reason for applying, and resume.

## Local development

1. Enable 2-Step Verification for the Gmail account used to send the messages.
2. Create an App Password in that Google Account's Security settings.
3. Copy `.env.example` to `.env.local` and set `SMTP_USER` and `SMTP_APP_PASSWORD`. Do not commit or share `.env.local`.
4. Restart the development server with `npm run dev`.

The App Password belongs to the sender account in `SMTP_USER`; use `info.qyzen@gmail.com` if that account will send the form messages.

The job and internship application forms post applicant details and a PDF, DOC,
or DOCX resume (up to 3 MB) to `/api/application`. The server emails the
application and attachment to the hiring inbox; submissions are not stored by
the website.

## Render backend with the Cloudflare website

Create a Render **Web Service** from this repository and use:

- Build command: `npm ci`
- Start command: `npm start`
- Health check path: `/healthz`

Set these Render environment variables:

- `SMTP_USER`: the Gmail account used to send form emails.
- `SMTP_APP_PASSWORD`: an App Password generated for that same Gmail account.
- `ALLOWED_ORIGINS`: the exact origin of the production website, without a
  trailing slash. For the current site this is
  `https://qyzensoftwaresolutions.info-qyzen.workers.dev`.

The frontend currently targets `https://qyzen.onrender.com` by default. If the
Render URL changes, set `VITE_API_BASE_URL` to the new service URL in the
Cloudflare site's build environment and rebuild/redeploy the frontend. The
browser will then call the Render API while visitors continue using the
Cloudflare website URL. Never put SMTP credentials in `VITE_` variables or in
the frontend.

For Vercel, the same handler files can also be deployed as serverless functions
by setting `SMTP_USER` and `SMTP_APP_PASSWORD` in the Vercel project settings.
