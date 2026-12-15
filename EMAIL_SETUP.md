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

## Vercel deployment

Add `SMTP_USER` and `SMTP_APP_PASSWORD` under the project's Environment Variables, then redeploy. The `api/contact.js` and `api/application.js` functions handle production requests; Vite provides both endpoints locally.

The current `workers.dev` deployment serves the static site without these API
functions. To use the forms there, proxy `/api/contact` and `/api/application`
to Vercel or deploy the site and API together on Vercel.
