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
- `app/api/v1/{auth,places,cultures,literature,schools,people,users,logs,upload,swagger}`.
- `components/{layout,homepage,sections,ui,Admin}` for shared UI.
- `lib/fetchItem.js` (`fetchData`, `fetchItem`) fetches server-side using `API_BASE_URL`; uses Next revalidate.
- `models/*` define Mongoose schemas; `temp-refined-design/` is the homepage visual reference.

## Conventions
- Follow existing patterns/style in nearby files; keep JS/JSX (no TS migration).
- Preserve API/schema field names (`title`, `description`, `coverImage`, `gallery`, `location`, `likesCount`, etc.).
- Nepali/Devanagari copy is primary; keep existing wording when wiring backend data.
- Homepage redesign must match `temp-refined-design/` exactly, except `सुचनाहरु` stays hardcoded (no backend).
- Reuse existing assets/data; do not add placeholder design assets unless asked.
- Use `next/image` and existing icon/style patterns; avoid unnecessary comments.
- Never expose/log secrets or commit `.env` values.

## UI Refining Update Phase
The site is currently ongoing UI Updates, while doing so keep in mind these:
- The UI references are in temp-refined-design
- The UI components are needed to be almost exactly like the designs specified in that directory
- The updated UI components are needed to support the existing data flow i.e. backend or static assets that are used by old ui components
- When updating UI, first read how the old component is wired, and then update that component with the new one
- If u incur any ambiguity between the refined design and the existing infra for data then ask me don't assume things