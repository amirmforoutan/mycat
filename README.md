# KitchenDraw Catalog Manager - Node.js / Express / Vercel

This is a plain Node.js Express implementation for Vercel. It does not use Next.js.

## Structure

```text
api/index.js          Express API server for Vercel serverless
public/index.html     Catalog list UI with Request and Download buttons
vercel.json           Vercel routing config
package.json          Node dependencies and scripts
```

## APIs

### GET `/api/catalog/list`
Returns the catalog list.

### POST `/api/catalog/request`
Sends and activates a catalog request. It first compares partner rows before/after the request and activates the newly-created row; email is only used as a fallback/disambiguation.

Body:

```json
{
  "userId": "USER_ID",
  "email": "customer@example.com",
  "password": "optional customer password",
  "catalogId": 50985,
  "packId": 554
}
```

`userId` is supplied by you. The app does not try to derive it from the old PHP request file.

### POST `/api/catalog/download`
Gets the `.PAC` link and streams the file back to the browser.

Body:

```json
{
  "packid": "554",
  "sitecode": "ZAJHKSQLIG5YQOFRXBIQNE6",
  "email": "customer@example.com",
  "mdp": "PASSWORD"
}
```

## Local run

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Deploy to Vercel

```bash
vercel
```

or upload/import the project in the Vercel dashboard.

## Optional environment variables

These are currently defaulted based on the PHP behavior, but you can set them in Vercel:

```text
KD_PARTNER_ID=36
KD_PARTNER_PASSWORD=MSY638
```

## Status storage

The UI stores catalog statuses in the browser's `localStorage`:

- Not started
- Requested
- Downloaded
- Error

This means the status is per browser/device. If you need shared status across all users, add a database such as Vercel KV, Supabase, Neon, or MongoDB.
