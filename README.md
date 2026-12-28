# BVS Construction

[Public website](https://bvs-construction.onrender.com) · [Balu’s visiting card](https://bvs-construction.onrender.com/card/)

Vite, React, TypeScript and GSAP. Static English and Tamil site. No backend. Enquiries are drafts that customers send themselves. Consultation drafts use per-tab session storage. No analytics or server-side lead storage.

## Development

Use Node 22.12+ or 24 LTS with npm. Run `npm ci`, then `npm run dev`. Before release run `npm run lint`, `npm run typecheck`, `npm run build`, `npm test` and `node audit.mjs`. Playwright uses Edge by default. Set BROWSER_CHANNEL=chrome for Chrome. Browser tests use loopback port 4291 and refresh the social image locally. Set BASE_URL to test a deployed site. Lighthouse uses ports 4292 and 9324. Screenshots and test PDFs go to .test.

## Maintaining content

See CONTENT_GUIDE.md and CONSTRUCTION_PROCESS.md for asset production, CUSTOMER_REQUIREMENTS.md for fields, FUTURE_PROJECTS_GUIDE.md for real projects and DEPLOYMENT_GUIDE.md for Render. English and Tamil portfolio assets are committed. Python and browser binaries are unnecessary for Render.

