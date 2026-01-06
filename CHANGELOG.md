# Changelog

## v0.4.0 (2026-04-15)

- Add structured data generation for property and city pages (JSON-LD)
- Implement dynamic sitemap.xml with all property and city routes
- Add rate-limiting middleware on inquiry API endpoint
- Fix property card grid layout breaking on iPad viewports
- Upgrade Payload CMS to 3.85.0

## v0.3.0 (2026-03-10)

- Add multi-step inquiry form with Zod server validation
- Implement hidden-field source attribution for form submissions
- Integrate external search widget with React fallback wrapper
- Add robots.txt and meta template helpers

## v0.2.0 (2026-02-14)

- Set up Payload CMS collections: Properties, Cities, Inquiries, Users
- Build property listing and detail pages with dynamic routing
- Add city/standorte pages with filtered property grids
- Create CMS data fetching layer with fixture fallback

## v0.1.0 (2026-01-20)

- Initial Next.js 16 App Router setup with TypeScript and Tailwind CSS v4
- Configure Payload CMS inside Next.js app with SQLite (dev) / Postgres (production)
- Add basic page templates: homepage, layout, globals
- Set up Vercel deployment config and preview branches
