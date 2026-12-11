# Fibrehood — Standalone Deployment

This site builds to a static bundle hosted on **Cloudflare Pages**, with a
Pages Function that sends enquiry emails through **Resend**.

## Build

```bash
npm install
npm run build        # outputs the static site to dist/
```

## Lead capture

Signups, contact forms and partnership enquiries `POST` to `/api/lead`, handled
by `functions/api/lead.js`. Partnership enquiries are sent to
`sales@fibrehood.co.zw`. Other website enquiries also go there by default, or
to `FIBREHOOD_LEADS_EMAIL` when configured.

Set these variables in Cloudflare Pages → Settings → Variables and Secrets:

- `RESEND_API_KEY` as a secret.
- `FIBREHOOD_FROM_EMAIL` as a sender address on a domain verified in Resend.
- Optionally, `FIBREHOOD_LEADS_EMAIL` for non-partnership enquiries.

Enquiry delivery returns an error until the required Resend variables are
configured. Keep the Resend secret out of the client bundle and repository.

## Run locally (with the lead API)

```bash
npm run build
npx wrangler pages dev dist
```

`wrangler pages dev` serves `dist/` and the `functions/` directory together.
Configure the mail variables locally to test email delivery.

## Deploy to Cloudflare Pages

1. Configure the required Resend variables above in the Pages project.
2. Deploy (choose one):
   - Git-connect the repo in Cloudflare Pages (build command `npm run build`,
     output directory `dist`); the `functions/` directory is deployed
     automatically.
   - Or run `npx wrangler pages deploy dist`.

## Notes

- SPA routing is handled by `public/_redirects` (`/* → /index.html 200`).
  `/api/lead` is served by the Pages Function and takes precedence over the
  redirect.
- The four auth pages (`/login`, `/register`, `/forgot-password`,
  `/reset-password`) render a "coming soon" placeholder — they're kept so
  existing links don't break.
