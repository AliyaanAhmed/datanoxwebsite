# Lead capture on Vercel

The contact, partner and white paper forms post JSON to `/api/leads/`. The
Route Handler validates the payload and writes one JSON object for each valid
submission to a **Private Vercel Blob** store. The Blob credential remains on
the server and is never sent to a browser.

## Required Vercel setup

1. Create a **Private Blob** store. The current `data-store` shown in the
   dashboard is Public; do not put contact details into it. If its access mode
   cannot be changed to Private, create a separate Private store.
2. Connect the Private store to the `datanox-website` project for Production
   and Preview. Connect Development too if you want to submit from a local
   checkout. Vercel should configure the store credentials for the project.
3. Keep the store credential server-only. Never name it `NEXT_PUBLIC_*`, put
   it in source control, or send it in chat.
4. In Vercel, use the default Next.js build settings. Do not set an Output
   Directory of `out/`; this app needs its Next.js runtime for `/api/leads/`.
5. Set `SITE_INDEXABLE=true` for Production and `false` for Preview.

For local development, link this checkout to the Vercel project and pull its
Development environment into the ignored `.env.local` file with `vercel env
pull .env.local`. Do not commit that file.

## Record format

Each blob is stored under `leads/YYYY/MM/DD/<uuid>.json` and contains:

```json
{
  "schema_version": 1,
  "id": "unique submission id",
  "kind": "contact",
  "submitted_at": "server timestamp in ISO 8601",
  "data": {
    "name": "...",
    "email": "...",
    "organisation": "...",
    "role": "...",
    "product": "...",
    "sector": "...",
    "message": "..."
  },
  "context": {
    "page_path": "/contact/",
    "referrer": "https://example.com/",
    "timezone": "...",
    "language": "...",
    "utm_source": "..."
  }
}
```

Paper records have `kind: "paper"` and include the paper title, file path,
name, email and industry. Partner enquiries use `kind: "partner"` and the
same enquiry fields as contact submissions. The server does not store IP
addresses, full page URLs, or unknown request properties.

## Operational requirements

- A Blob store is object storage, not a searchable lead database. Each
  submission appears as a separate private JSON blob in Vercel Storage.
- Blob does not send notification emails. Choose a company email destination
  and mail provider if the team needs an alert for each enquiry.
- Add a Vercel Firewall rate limit for `POST /api/leads/` before production
  traffic. The route validates fields, checks same-origin requests, and
  discards a filled honeypot, but it does not include a durable rate limiter.
- Agree and implement a retention and deletion process for these blobs. The
  route does not automatically delete records.
- Submit test enquiries only after the Private store is connected. Confirm
  each JSON object appears in Manage Blobs and that the page shows success
  only when Vercel confirms the write.
