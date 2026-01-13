# Deutschland Immobilien Portal

Real-estate listing platform for the German market. Built with Next.js 16 (App Router, TypeScript, Tailwind CSS v4) and Payload CMS v3 — serving property search, city-based location pages, and a structured inquiry pipeline.

## Features

- **8 page templates** — responsive layouts for homepage, property listings, individual property detail, city/standorte pages, CMS admin, and utility routes
- **Payload CMS integration** — collections for properties, cities, users, and inquiries, served via the Next.js app through `@payloadcms/next`
- **~700 programmatic reference pages** — city-specific property pages rendered from CMS data with dynamic metadata and structured data
- **Multi-step inquiry form** — Zod server validation, hidden-field source attribution, rate-limited email delivery
- **External search widget** — JS snippet integration with fallback UI when the widget script is unavailable
- **Technical SEO baseline** — dynamic `sitemap.xml`, JSON-LD structured data (`Product`, `Place`, `LocalBusiness` schemas), robots.txt, meta template helpers
- **Performance budget** — Lighthouse mobile ≥90 performance, ≥95 SEO on template types; Core Web Vitals tracking

## Architecture

```
app/                          # Next.js App Router pages
├── (payload)/                # Payload CMS admin and API routes
├── api/inquiries/            # Rate-limited form submission endpoint
├── immobilien/               # Property listing and detail pages
├── standorte/                # City/location pages
collections/                  # Payload CMS collection configs
├── Cities.ts                 # City taxonomy collection
├── Properties.ts             # Property listing collection
├── Inquiries.ts              # Submission storage collection
├── Users.ts                  # Admin authentication
components/                   # Shared UI components
├── InquiryForm.tsx           # Multi-step form with validation
├── PropertyCard.tsx          # Property listing card
├── SearchWidget.tsx          # External widget wrapper
lib/                          # Utilities
├── cms.ts                    # Payload data fetching helpers
├── fixtures.ts               # Development fixture data
├── inquiry.ts                # Form handling and email delivery
├── rate-limit.ts             # Sliding-window rate limiter
├── seo.ts                    # Structured data generators
```

Rendered on Vercel with PostgreSQL (Neon) and preview deployments per branch. CMS content seeded via a private migration pipeline.

## Tech Stack

Next.js 16 · TypeScript 5 · Tailwind CSS v4 · Payload CMS 3 · PostgreSQL (Neon) · Zod · Vitest

## Key Design Decisions

- **App Router colocation** — Payload mounts its admin UI under `/(payload)/` within the same Next.js app, keeping CMS and frontend in a single deployment artifact
- **Server-first rendering** — property and city pages use async server components with streaming Suspense boundaries around the search widget and inquiry form
- **Rate-limited submissions** — inquiry endpoint uses an in-memory sliding-window limiter (configurable via env) to prevent abuse without an external cache
- **Structured data per template type** — `Property` schema for listing detail pages, `Place`/`LocalBusiness` for city pages, `WebSite` for the homepage — generated at render time from CMS fields
- **Dynamic fixture fallback** — when CMS data is unavailable (dev mode), the app falls back to local fixtures that mirror the production collection shape, ensuring pages render without a live database

## Roadmap

- City pages rollout across all 11,000+ German municipalities
- Multi-language support (German primary, English fallback)
- Mortgage calculator integration with Interhyp API
- Agent dashboard with listing management

---

*Built because the German real-estate market needed a modern, CMS-driven portal with strong SEO foundations — without the bloat of WordPress-based solutions.*
