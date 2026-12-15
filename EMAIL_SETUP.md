# Contact email setup

The contact form sends messages through Gmail SMTP to `info.qyzen@gmail.com`. SMTP credentials stay on the server and are never included in the browser bundle.

## Local development

1. Enable 2-Step Verification for the Gmail account used to send the messages.
2. Create an App Password in that Google Account's Security settings.
3. Copy `.env.example` to `.env.local` and set `SMTP_USER` and `SMTP_APP_PASSWORD`. Do not commit or share `.env.local`.
4. Restart the development server with `npm run dev`.

The App Password belongs to the sender account in `SMTP_USER`; use `info.qyzen@gmail.com` if that account will send the form messages.

## Vercel deployment

Add `SMTP_USER` and `SMTP_APP_PASSWORD` under the project's Environment Variables, then redeploy. The `api/contact.js` function handles production requests; Vite provides the same endpoint locally.
