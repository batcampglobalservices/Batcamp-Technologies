# Batcamp Technologies — website

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Motion · Supabase

```bash
npm install
cp .env.example .env.local   # fill in the values below
npm run dev                  # http://localhost:3000
npm run build && npm start
```

## Where to edit content

| What | File |
| --- | --- |
| Company name, tagline, URL, contact email, social links | `lib/site.ts` (+ `.env`) |
| Products (add/remove, status, copy, URL, screenshots) | `lib/products.ts`, `public/products/` |
| Engineering capabilities & engagement steps | `lib/solutions.ts` |
| Enquiry types, extra questions & validation | `lib/contact.ts` |
| Logo (vector) | `components/ui/Logo.tsx`, `app/icon.svg` |

Product **status** drives labels everywhere: `live`, `open-source`, `in-development`, `venture`, `experiment`.
Products with `images` show real screenshots (greyscale until hovered or centred on touch screens); others use a generative motif.
Social links render only when added to `site.socials`.

## Supabase: enquiries, visits and `/admin`

1. **Create a project** at [supabase.com](https://supabase.com).
2. **Run the SQL** in the SQL editor, in order:
   - `supabase/migrations/0001_init.sql` — `enquiries` and `page_views` tables (RLS on, no public policies)
   - `supabase/migrations/0002_admin_functions.sql` — aggregation functions for the dashboard
3. **Create admin users**: Authentication → Users → *Add user* (email + password).
   Then Authentication → Sign In / Providers → **disable "Allow new users to sign up"**.
4. **Set environment variables** (locally in `.env.local`, and in your host):

   | Variable | Notes |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | Project URL |
   | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | `sb_publishable_…` (or legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY`); used for admin sign-in sessions |
   | `SUPABASE_SECRET_KEY` | `sb_secret_…` (or legacy `SUPABASE_SERVICE_ROLE_KEY`). **Server-only secret** — never prefix with `NEXT_PUBLIC_` |
   | `ADMIN_EMAILS` | Comma-separated allowlist, e.g. `you@batcamp.tech,ops@batcamp.tech` |
   | `ANALYTICS_SALT` | Random secret, e.g. `openssl rand -hex 32` |
   | `ANALYTICS_TIMEZONE` | Defaults to `Africa/Lagos` |

5. Sign in at **`/admin/login`**.

### What `/admin` shows

- **Overview** — visitors today / 7 days, new and total enquiries, counts by type, a 30-day chart, top pages, latest enquiries.
- **Visits** — 7 / 30 / 90-day ranges, daily chart, top pages, referrers, devices, browsers, countries.
- **Enquiries** — all, or filtered to Projects, Partnerships, Business and Contacts (general); status filters, search, pagination, CSV export.
- **Enquiry detail** — full message and answers, reply by email / call, status (New → In progress → Replied → Archived) and internal notes.

### How it's secured

- Every admin page, data read, server action and the CSV export re-verifies the Supabase session (`getUser()`), then checks the email against `ADMIN_EMAILS`. Non-admins get the same generic sign-in error as a wrong password.
- The database is only reached with the service-role key on the server; the browser never gets table access (RLS on, no policies).
- Sign-in attempts are rate-limited; `/admin` is `noindex` and disallowed in `robots.txt`.

### Analytics privacy

Page views are recorded by `components/analytics/Tracker.tsx` → `/api/track`: path, referrer host, device, browser, country (if the host sends a geo header) and a **daily-rotating anonymous hash** — no cookies and no raw IPs. Visitors with Do Not Track or Global Privacy Control are skipped, as are bots and `/admin`.

### Enquiry delivery

`/api/contact` validates on the server, stores the enquiry in Supabase and, optionally, emails it via [Resend](https://resend.com) (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`). If neither is configured, the form tells the visitor their message was **not** sent.

## Structure

```
app/
  (site)/        public pages: home, about, products, products/[slug], solutions, ventures, contact
  admin/         (auth)/login and (dashboard)/ overview, visits, enquiries, enquiries/[id], export
  api/           contact, track
components/
  admin/         nav, login form, stat tiles, tables, visits chart
  analytics/     page-view tracker
  layout/        Header (+ mobile menu), Footer, MobileDock
  motion/        reveal, char/line masks, marquee, magnetic, parallax, spotlight, cursor
  products/      index, carousel, art, shots, device stage, motifs, status badge
  sections/      hero, home sections, product reel, page hero
lib/
  admin/         auth guard, data access, server actions
  supabase/      server clients
supabase/migrations/   SQL to run in Supabase
```
