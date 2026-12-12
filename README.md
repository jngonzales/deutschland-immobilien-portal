# Deutschland Immobilien Portal

A Next.js and Payload CMS project for publishing German property listings by city and collecting inquiries. Editors can manage properties and city content in Payload. The inquiry endpoint I implemented validates submissions, throttles requests per client, and stores accepted submissions in the CMS.

## Inspect the work

- [City page and metadata](src/app/standorte/%5Bslug%5D/page.tsx): the city route reads CMS content for the page, metadata and structured data.
- [Inquiry endpoint](src/app/api/inquiries/route.ts): checks the request, validates contact details and stores accepted inquiries. [See my changes to the endpoint](https://github.com/jngonzales/deutschland-immobilien-portal/commit/483712d7b90a9523baf66133bf38eb4271e610b3).
- [Validation tests](tests/forms.test.ts) and [throttling tests](tests/rate-limit.test.ts): examples of accepted and rejected input and the rate-limit window.

## Run locally with sample data

```sh
npm install
npm run seed
npm run dev
```

Open `http://localhost:3000` for the site and `/admin` for Payload. Run `npm test` for the unit suite.

## Scope of this repository

- The [checked-in Payload configuration](src/payload.config.ts) uses SQLite. The default local database is `payload.db`.
- The [CMS read layer](src/lib/cms.ts) can fall back to [sample records](src/lib/fixtures.ts) when a query fails or returns no records. Local screenshots or seeded listings should be read as sample data.
- The [rate limiter](src/lib/rate-limit.ts) holds counters in memory. Limits apply to the running instance rather than a shared deployment-wide counter.
