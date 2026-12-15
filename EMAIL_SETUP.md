# Email setup

Service enquiries, job applications, and internship applications are sent
through the Gmail API to `info.qyzen@gmail.com`. OAuth credentials stay on the
server and are never included in the browser bundle.

The service enquiry form collects service-specific project goals, timing, budget
where relevant, and an optional existing website or product link. Job
applications include the selected role, contact details, resume, and optional
cover letter. Internship applications include the applicant's college,
interested domain, reason for applying, and resume.

## Local development

1. In Google Cloud Console, create a project and enable the Gmail API.
2. Configure the OAuth consent screen for `info.qyzen@gmail.com`. For a
   production service, publish the consent screen; refresh tokens for Gmail
   scopes expire after seven days while the app remains in Testing.
3. Create a Web application OAuth client. Add
   `https://developers.google.com/oauthplayground` as an authorized redirect URI.
4. Open [Google OAuth Playground](https://developers.google.com/oauthplayground),
   enable **Use your own OAuth credentials** in its settings, and enter the
   client ID and secret. Authorize the
   `https://www.googleapis.com/auth/gmail.send` scope as
   `info.qyzen@gmail.com`, exchange the authorization code, and copy the
   resulting refresh token directly to the server environment.
5. For local development, copy `.env.example` to `.env.local` and set
   `GMAIL_OAUTH_CLIENT_ID`, `GMAIL_OAUTH_CLIENT_SECRET`, and
   `GMAIL_OAUTH_REFRESH_TOKEN`. Never commit or share `.env.local`.
6. Restart the development server with `npm run dev`.

The OAuth client and refresh token must belong to the Gmail account that sends
the messages. Keep all three values private.
The local Vite API middleware handles `/api` requests directly. If its Gmail
OAuth variables are missing, it returns a configuration error instead of
contacting the production Render service.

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

- `GMAIL_OAUTH_CLIENT_ID`: OAuth client ID from Google Cloud.
- `GMAIL_OAUTH_CLIENT_SECRET`: matching OAuth client secret.
- `GMAIL_OAUTH_REFRESH_TOKEN`: offline refresh token authorized for the
  `gmail.send` scope as `info.qyzen@gmail.com`.
- `ALLOWED_ORIGINS`: the exact origin of the production website, without a
  trailing slash. For the current site this is
  `https://qyzensoftwaresolutions.info-qyzen.workers.dev`.

The frontend currently targets `https://qyzen.onrender.com` by default. If the
Render URL changes, set `VITE_API_BASE_URL` to the new service URL in the
Cloudflare site's build environment and rebuild/redeploy the frontend. The
browser will then call the Render API while visitors continue using the
Cloudflare website URL. Never put OAuth credentials in `VITE_` variables or in
the frontend.

The Gmail API sends messages over HTTPS, so it avoids Render Free's blocked
outbound SMTP ports.
