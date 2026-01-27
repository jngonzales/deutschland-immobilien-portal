# Migration: v1 → v2 Architecture

## Background

The original v1 prototype used Payload as a standalone Express server with a separate Next.js frontend. v2 colocated everything inside the Next.js app using `@payloadcms/next`.

## Migration Steps (completed 2026-02-10)

### Database

- Migrated from Payload's Mongo adapter to SQLite (dev) / PostgreSQL via Neon (production)
- Ran Payload migration CLI to transform collection schemas
- Updated field types: `relationship` → `upload` for image fields, `array` → `blocks` for property features

### Routing

- Moved admin UI from `/admin` (standalone) to `/(payload)/admin` (colocated)
- Updated API routes from Express middleware to Next.js Route Handlers
- Removed reverse proxy config (was using nginx to split traffic between Express + Next.js)

### Components

- Converted class-based Payload admin components to server-compatible RSC where possible
- Extracted shared UI into `components/` — was previously duplicated across both apps
- Replaced `react-hook-form` with native Zod + server actions for the inquiry form

### Configuration

- Consolidated env vars — previously split between `.env.next` and `.env.payload`
- Removed `payload.config.ts` standalone server config; now uses `@payloadcms/next` plugin options

## Rollback Plan

If the colocated architecture causes build issues on Vercel:

1. Revert to separate deployments (two `vercel.json` configs)
2. Keep the shared component library as an internal npm package
3. Use Vercel Monorepo support to coordinate deploys

Not needed so far — colocated build times are within acceptable range (~45s).
