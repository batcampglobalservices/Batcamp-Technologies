# Batcamp Technologies — website

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Motion · Lucide

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where to edit content

| What | File |
| --- | --- |
| Company name, tagline, URL, contact email, social links | `lib/site.ts` (+ `.env`) |
| Products & ventures (add/remove, status, copy, visual motif) | `lib/products.ts` |
| Engineering capabilities & engagement steps | `lib/solutions.ts` |
| Enquiry types & form validation | `lib/contact.ts` |
| Logo (vector) | `components/ui/Logo.tsx`, `app/icon.svg` |

Product **status** drives labels everywhere: `live`, `in-development`, `venture`, `experiment`.
Set `url` on a product only once a public site exists — a "Visit" button appears automatically.
Social links render only when added to `site.socials`.

## Contact form

Validated on client and server (`app/api/contact/route.ts`). Delivery uses [Resend](https://resend.com).
Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
Until configured, the API returns `503 not_configured` and the form tells visitors their message was **not** sent.

## Structure

```
app/            routes (home, about, products, products/[slug], solutions, ventures, contact, api/contact)
components/
  layout/       Header (nav + mobile menu), Footer
  motion/       Reveal, MaskLines/MaskWords, ScrollText, MotionProvider (reduced-motion aware)
  products/     ProductIndex, ProductArt, ProductMotif (generative SVG identities), StatusBadge
  sections/     Hero, home sections, PageHero
  contact/      ContactForm
  ui/           Button/ArrowLink, Logo, SectionHeader
lib/            content + config
```
