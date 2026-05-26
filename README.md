# Partner Page

A single-page replica of the **Helicopter Tours** activity page from [mauritius-explored](https://github.com/mauritius-explored). Uses the same content and images (fetched from Supabase).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3001](http://localhost:3001). (Port 3001 avoids conflict with mauritius-explored on 3000.)

## Build

```bash
npm run build
npm run start
```

## Content

- **Page**: One route at `/` showing the Helicopter Tours activity (same as `mauritius-explored` at `/top-activities-mauritius/helicopter-tour`).
- **Images**: Loaded from the same Supabase project (`wpktirmzveoovxjqbqpq`) in the `images` bucket.
- **Data**: Inlined in `src/data/helicopter-activity.ts` (no edits to mauritius-explored).

Use this as a starting point to ideate on a dedicated partner/landing page.
