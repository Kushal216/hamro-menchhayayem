# AGENTS.md

## Stack
- Next.js 16 (App Router) + React 19, JS/JSX; `@/*` alias (`jsconfig.json`).
- Tailwind CSS v4 via `app/globals.css`; no separate tailwind config.
- MongoDB/Mongoose (`models/`, `lib/db.js`); REST APIs in `app/api/v1/*`.
- Cloudinary uploads: `app/api/v1/upload` + `lib/cloudinary.js`; auth cookie/JWT in `proxy.js`.

## Commands
- `npm run dev` — local dev
- `npm run lint` — ESLint (`eslint-config-next` core-web-vitals)
- `npm run build` — production build / route validation
- No test script configured; verify changes with lint/build when relevant.

## Structure
- `app/(public)/*` public pages; `app/(admin)/admin/*` admin (protected by `proxy.js`).
- `app/api/v1/{auth,places,cultures,literature,schools,people,users,logs,site-content,upload,swagger}`.
- `components/{layout,homepage,sections,ui,Admin}` for shared UI.
- `lib/fetchItem.js` (`fetchData`, `fetchItem`) fetches server-side using `API_BASE_URL`; uses Next revalidate.
- `models/*` define Mongoose schemas; `temp-refined-design/` is the homepage visual reference.

## Conventions
- Follow existing patterns/style in nearby files; keep JS/JSX (no TS migration).
- Preserve API/schema field names (`title`, `description`, `coverImage`, `gallery`, `location`, `likesCount`, etc.).
- Nepali/Devanagari copy is primary; keep existing wording when wiring backend data.
- Keep admin UI in English except for the login page.
- Homepage redesign must match `temp-refined-design/` exactly, except `सुचनाहरु` stays hardcoded (no backend).
- Reuse existing assets/data; do not add placeholder design assets unless asked.
- Use `next/image` and existing icon/style patterns; avoid unnecessary comments.
- Never expose/log secrets or commit `.env` values.

## Current UI and data-flow notes
- Keep public pages server-rendered where practical. TanStack Query data is prefetched with `PrefetchedQuery` and hydrated into client components; query definitions live in `lib/queries.js`.
- Public SEO metadata is built with `lib/seo.js`; detail-page social images should use the item's `coverImage`. Keep sitemap and robots behavior in `app/sitemap.js` and `app/robots.js`.
- Preserve the homepage hero behavior in `components/homepage/HeroImage.jsx`: preload the next image, crossfade only after it loads, pause/resume autoplay on hover, and keep carousel controls independently clickable. Optional slide `link` values accept site-relative paths (for example `/places/gaukhuri-dham`) or absolute HTTP(S) URLs and navigate in the same tab.
- Editable homepage, About, municipality, and contact content is stored in page-level models and served from `/api/v1/site-content/{home|about|municipality|contacts}`. GET is public; PUT/PATCH require an admin token.
- Admins edit these documents at `/admin/site-content`; the editor supports adding/removing slides, cards, creator profiles, contact groups, and entries, plus uploading images through Cloudinary.
- Seed missing initial content with `npm run seed:site-content`; it reads `data/site-content.seed.json` and `DB_URL`, and leaves existing documents unchanged.
- Notices are stored in MongoDB (`models/notice.js`) and served from `/api/v1/notices`. `/api/v1/cron/notices` syncs new Facebook posts from `https://www.facebook.com/menchhayayemmun/` (Vercel cron daily at 00:00 NPT, `CRON_SECRET` or admin auth). Sync adds only new posts, uses `publishedAt` as the pointer, and uploads scraped images to Cloudinary. Admins can edit/delete/sync at `/admin/notices`. The municipality anthem audio stays hardcoded.