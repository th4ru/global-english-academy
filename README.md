# Global English Academy

> Learn English. Build confidence. Achieve excellence.

A complete academy website and admissions API for Global English Academy. The site
covers five programmes (Early English, Primary English, Lower Secondary,
Secondary & Examination Preparation, and Adult English) and includes pages for
about, courses, teachers, timetables, fees and registration, student resources,
achievements, and contact.

## Stack

- **Frontend:** Next.js 16 (App Router), React 19, Tailwind CSS 4
- **Backend:** Express 5 with Helmet, CORS, and rate-limited form endpoints
- **Workspaces:** npm workspaces with a shared content folder

## Project structure

```text
.
├─ frontend/              Next.js app (pages, components, styles)
│  ├─ app/                Routes, metadata, sitemap and OG image
│  ├─ components/         UI, navigation, forms, quiz, timetables
│  ├─ content/            Synced copy of shared content (generated)
│  └─ lib/                Typed content helpers and API client
├─ backend/               Express API
│  ├─ src/                Server, validation, storage, content loader
│  ├─ src/data/content/   Synced copy of shared content (generated)
│  └─ data/               Form submissions (created at runtime)
├─ shared/                Single source of truth for all site content
└─ scripts/sync-content.mjs
```

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer

## Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The Express API runs on
<http://localhost:4000>, and the frontend proxies browser requests for `/api/*`
to it.

`npm run dev` also copies `shared/` into the frontend and backend before starting,
so content changes are picked up on the next restart.

## Production

```bash
npm run build
npm start
```

`npm run build` type-checks and prerenders the frontend. `npm start` runs the
built Next.js app and the Express API together.

Individual workspaces:

```bash
npm run sync
npm run dev -w frontend
npm run dev -w backend
npm run build -w frontend
npm start -w backend
```

Run `npm run sync` first when using a workspace command directly, so both
projects receive the latest content from `shared/`.

## Editing content

All copy, fees, timetables, staff profiles, resources, and contact details live in
`shared/`:

| File | Controls |
| --- | --- |
| `site.json` | Name, tagline, contact details, address, social links, announcement |
| `home.json` | Homepage hero, stats, testimonials, feature blocks |
| `about.json` | About page story, values, timeline, team approach |
| `programmes/*.json` | The five course pages |
| `teachers.json` | Teacher profiles |
| `timetable.json` | Terms, weekly classes, timetable filters |
| `fees.json` | Fees, discounts, policies, payment notes |
| `resources.json` | Study guides, downloads, and the level-check quiz |
| `achievements.json` | Results, destinations, and success stories |
| `contact.json` | Contact page copy, opening hours, FAQs |

After editing, run `npm run sync` (or restart the dev server). Never edit the
generated copies in `frontend/content` or `backend/src/data/content`; they are
replaced on every sync.

The included address, phone number, email, fees, staff names, and results are
realistic placeholders. Replace them with your academy's real details before
launch.

## Forms and submissions

- `POST /api/registrations` accepts course registrations.
- `POST /api/enquiries` accepts general enquiries.
- Submissions are appended to `backend/data/submissions.json`.
- Both endpoints validate input and are rate limited to 8 submissions per IP per
  10 minutes.
- `GET /api/admin/submissions?type=registrations` (or `type=enquiries`) lists
  submissions. It requires the `x-admin-key` header to match `ADMIN_KEY`.

```bash
curl -H "x-admin-key: your-secret-key" \
  "http://localhost:4000/api/admin/submissions?type=registrations"
```

For production, replace the JSON store with a database or CRM integration if you
expect concurrent traffic. The storage layer is isolated in
`backend/src/store.js`.

## API routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/site` | Site-wide settings |
| GET | `/api/home` | Homepage content |
| GET | `/api/about` | About page content |
| GET | `/api/courses` | Programme summaries |
| GET | `/api/courses/:slug` | Full programme |
| GET | `/api/teachers` | Teacher profiles |
| GET | `/api/timetable` | Terms and classes |
| GET | `/api/fees` | Fees and policies |
| GET | `/api/resources` | Guides and quiz |
| GET | `/api/achievements` | Results and stories |
| GET | `/api/contact` | Contact details and FAQs |
| POST | `/api/registrations` | Course registration |
| POST | `/api/enquiries` | General enquiry |
| GET | `/api/admin/submissions` | Protected submission list |

## Environment variables

### Backend (`backend/.env`)

Copy `backend/.env.example` and adjust:

```dotenv
PORT=4000
CORS_ORIGIN=http://localhost:3000
ADMIN_KEY=change-me-in-production
```

- `PORT` — Express port.
- `CORS_ORIGIN` — comma-separated allowed browser origins.
- `ADMIN_KEY` — secret for the admin submissions endpoint. Always change this in
  production.

### Frontend

Create `frontend/.env.local` when needed:

```dotenv
# Express API used by server components and the /api proxy
API_URL=http://localhost:4000

# Canonical site URL used in metadata, sitemap and Open Graph tags
NEXT_PUBLIC_SITE_URL=https://www.example.com
```

`API_URL` is read by `next.config.mjs` for the rewrite and by `lib/api.ts` for
server-side fetches. In production, set it to the public API origin and restart
the frontend after changing it.

## Notes

- Fonts are self-hosted through `@fontsource-variable` packages, so builds do not
  depend on Google Fonts.
- Pages fall back to the bundled shared content if the Express API is unavailable.
- Registration and enquiry forms need the backend running.
- The timetable explorer, level check, mobile menu, and print buttons are client
  components.
- The site includes metadata, JSON-LD organisation data, a sitemap, robots.txt,
  an SVG favicon, and a generated Open Graph image.
