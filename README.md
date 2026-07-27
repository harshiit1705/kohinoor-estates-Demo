# Kohinoor Estates — AI-Powered Real Estate Lead Generation Platform

A premium real estate demo that pairs a buyer-facing marketing site with
a full admin panel for managing listings, leads, seller enquiries, and
appointments. Built with React, Vite, Tailwind CSS, Framer Motion, and
React Router. Localized for the Indian market (₹ Lakh/Crore pricing,
RERA numbers, Indian cities, +91 contact details).

**The homepage is untouched.** Every section, animation, color, and
component from the original single-page build is exactly as it was —
this update only adds new routes and wires existing forms to a real
(frontend) data layer.

## Tech stack

- **React 19** + **Vite** — fast dev server and optimized production build
- **React Router 7** — client-side routing for property pages, sell/rent, and the admin panel (admin routes are lazy-loaded, so public visitors never download that code)
- **Tailwind CSS** — same design tokens as the original build (`tailwind.config.js`)
- **Framer Motion** — scroll reveals, transitions, micro-interactions
- **react-icons** — Heroicons + Font Awesome

## Important: this is a frontend-only demo

There is no real backend, database, or WhatsApp/CRM integration here.
All "server" state — properties, leads, seller enquiries, appointments,
admin session — lives in `src/store/AppStore.jsx`, backed by
**localStorage**. That file is the single place every component reads
and writes through, so replacing it with real API calls later doesn't
require touching any page or component.

- **AI Assist** (`src/lib/aiAssist.js`) is a deterministic template
  generator, not a live model call — it's built so the function
  signature can be swapped for a real LLM API (e.g. Claude) behind a
  backend endpoint without changing the form that calls it.
- **WhatsApp buttons** open `wa.me` links with a pre-filled message —
  there's no WhatsApp Business API wired up.
- **Rich text / drag-reorder** are implemented as a plain textarea and
  arrow-button reordering respectively, to keep the demo dependency-free
  — swap for a real editor / dnd library if needed for production.

## Site map

**The entire site now requires an account.** Every route — including
the homepage — sits behind an auth gate. First-time / signed-out
visitors land on `/register` (the front door), and can go to `/login`
from there if they already have an account. After signing in or
signing up, routing checks the account's email — see "Who's an admin"
below — and sends admins to `/admin`; everyone else lands on the
homepage.

### Entry points
- `/register` — the site's landing page for anyone signed out; creates an account and signs you in immediately
- `/login` — sign in with an existing account (linked from Register, and from the footer)

### Who's an admin
Admin access isn't a checkbox at signup — it's decided by one thing
only: **the exact email address**. Anyone who logs in or registers
with that specific email is treated as an admin; every other email is
a customer, no matter what. That logic is one constant,
`ADMIN_EMAIL`, at the top of `src/store/AppStore.jsx` — change that
one line to change who the admin is.

### Public (requires any account — admin or customer)
- `/` — the original homepage, unchanged
- `/property/:id` — property details page (Book Site Visit, Contact
  Dealer, Call Dealer, Chat on WhatsApp, Ask AI About This Property)
- `/sell` — "Sell Your Property" enquiry page
- `/rent` — "Rent Your Property" enquiry page
- The existing homepage `#list-property` section and `#contact` form
  are unchanged, but now actually save submissions into the store
- A footer link (bottom row) reads "Admin Login" for anyone signed in
  as a customer, or "Admin Dashboard" for anyone already signed in as
  admin — clicking it as a customer logs you out first so `/login` can
  actually show the login form, then log back in with an admin account

### Admin (requires the account with the admin email)
- `/admin` — dashboard: total/for-sale/for-rent/featured properties, today's leads, appointments, seller enquiries, latest messages, most-viewed listings
- `/admin/properties` — table of all listings with Edit / Delete / Archive / Mark Sold / Mark Rented / Mark Featured / Save as Draft
- `/admin/properties/new` and `/admin/properties/:id/edit` — the 8-section multi-step listing form (Basic Info, Location, Pricing, Specifications, Amenities, Media, Description + AI Assist, SEO)
- `/admin/leads` — lead table with score, source, assigned agent, and status you can update inline
- `/admin/sellers` — seller/renter enquiries with expandable detail rows
- `/admin/appointments` — site visits across Upcoming / Completed / Cancelled / Rescheduled

A signed-in customer who tries to open an `/admin/*` URL directly is
redirected to the homepage, not to login — they do have an account,
just not the right role. That logic lives in
`src/routes/guards.jsx` (`RequireAuth`, `RequireAdmin`, `GuestOnly`),
which is also the one place to edit if this gate ever needs to open
back up (e.g. to let anonymous visitors browse again).

## How data flows end-to-end

- Properties added or edited in `/admin/properties` show up immediately
  on the public homepage's Featured Properties grid and at
  `/property/:id` — both read from the same store.
- The homepage contact form, the homepage "List Your Property" section,
  the dedicated `/sell` and `/rent` pages, and the AI chat widget all
  write into the same leads / seller-enquiries store that the admin
  dashboard reads from.
- The AI chat widget now asks up front whether you're buying/renting or
  selling/renting out your own property, then branches into the
  matching qualification flow — buyer answers create a lead and can
  book a site visit; seller answers create a seller enquiry.

## Getting started

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Production build

```bash
npm run build   # outputs to /dist
npm run preview # serve the production build locally
```

Deploy `/dist` to Vercel or Netlify — both `vercel.json` and
`public/_redirects` are included so client-side routes (like
`/login` or `/property/KE-2041`) resolve correctly on a static host.

## Project structure

```
src/
  store/AppStore.jsx        <- localStorage-backed data layer (properties, leads, sellers, appointments, accounts)
  lib/aiAssist.js            <- AI listing-copy generator (stub, swap for a real LLM call)
  routes/guards.jsx          <- RequireAuth / RequireAdmin / GuestOnly route guards
  components/                <- original homepage components, some now store-connected
    PropertyEnquiryForm.jsx   <- shared sell/rent form used by /sell and /rent
    ...
  pages/
    Login.jsx                 <- site-wide sign-in (admin or customer)
    Register.jsx               <- site-wide sign-up (always creates a customer account)
    Home.jsx                 <- the original homepage, unchanged
    PropertyDetails.jsx
    SellProperty.jsx
    RentProperty.jsx
    admin/
      AdminLayout.jsx         <- sidebar shell
      AdminDashboard.jsx
      AdminProperties.jsx
      AdminPropertyForm.jsx   <- 8-step add/edit form with AI Assist
      AdminLeads.jsx
      AdminSellerEnquiries.jsx
      AdminAppointments.jsx
  data/
    properties.js             <- seed data (still the source of truth on first load)
    agents.js
    testimonials.js
  App.jsx                     <- route definitions
  main.jsx                    <- BrowserRouter + AppStoreProvider
tailwind.config.js
```

## Notes for the pitch meeting

- Opening the site now always starts at `/register` — that's the point:
  every visitor (buyer or admin) signs up or signs in first, then
  lands somewhere role-appropriate.
- Add a property in `/admin/properties/new`, publish it, then check the
  homepage — it's the clearest way to show that listings are genuinely
  admin-managed, not hardcoded.
- Submit the homepage contact form or chat with Kohinoor AI, then check
  `/admin/leads` — same story for the lead pipeline.
- Register a real account from `/register` — anyone can sign up, but
  only one specific email address ever becomes an admin account. That
  check lives in `src/store/AppStore.jsx` as `ADMIN_EMAIL` /
  `roleForEmail()`, and it's the actual source of truth for who's an
  admin — not a role field someone could tamper with, and not
  something a public sign-up form can grant. Every other email that
  registers becomes a customer account, full stop. A seed admin
  account (using that same email) exists purely so the panel isn't
  empty on first load — it's intentionally not shown anywhere in the
  UI or documented here; open `seedUsers()` if you need the password,
  and change `ADMIN_EMAIL` (or delete the seed entirely) before this
  goes anywhere near a real client.
- Because this is frontend-only, data (including accounts) lives in the
  browser's localStorage — it persists across reloads but is local to
  that browser, and the login check ships in the same JS bundle the
  browser downloads, so it is not real security. Treat every admin
  route as a demo, not a protected surface, until a real backend and
  auth service sit behind it.
