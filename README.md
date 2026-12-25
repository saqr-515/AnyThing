# SAQR World

A small, honest library of trusted free resources — education, books, AI tools
and developer downloads — curated by Mohammed (SAQR) from Gaza, Palestine.

Live site: https://saqr-world-v-2.netlify.app/

## What is inside

- **4 focused sections** with real, curated resources (24 items), each card
  linking to the official site of its provider.
- **Search** across every resource from the navbar, plus per-section search,
  tag filters and a favorites filter.
- **Favorites** saved in the visitor's own browser (localStorage). No
  accounts, no database, no tracking.
- **Honest numbers:** the statistics on the home page are computed from the
  actual content in `src/data/resources.ts`.
- Legacy section URLs redirect to the closest focused section, and unknown
  URLs show a friendly 404 page.

## Run locally

```bash
npm install
npm start
```

## Build

```bash
npm run build
```

## Add a resource

Edit `src/data/resources.ts` and add an entry with a real official URL, a
short description and tags. The home-page statistics update automatically.

## Tech

React 18 · TypeScript · React Router · Tailwind CSS · Bootstrap utilities ·
Font Awesome. Deployed on Netlify.
