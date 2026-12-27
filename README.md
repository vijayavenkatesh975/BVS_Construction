# BVS Construction

Independent Vite, React and TypeScript static site for Balu in Virudhachalam. Hash links only. The consultation form composes a draft in WhatsApp. It has no lead database or upload endpoint. Attachments must be added in the chat.

## Development

Use Node 22.12+ or 24 LTS with npm. Install with `npm ci`, then `npm run dev`. Run `npm run lint`, `npm run typecheck` and `npm run build`. Use `npm test` after building. The test starts Vite preview on 127.0.0.1 port 4291, launches Edge and checks five viewport sizes. Set BROWSER_CHANNEL to chrome for Chrome. Set BASE_URL to an existing HTTPS site for remote verification. WhatsApp is intercepted and no messages are sent. Local tests refresh the concept image in public/preview.png.

## Content and drawings

Edit src/stages.json for the shared 17 stages. Run `python house.py` for projected models. To rebuild the A4 guide and detail illustrations use Python 3.11+ with `python -m pip install reportlab svglib qrcode pymupdf` and `python portfolio.py`. The generator checks PDF page count, text bounds, drawings and stage titles and writes proofs under .test. Commit public assets. Python is not required by Render.

Journey.tsx loads ScrollTrigger near the section. Short windows and reduced motion use manual controls. The diagram toggle switches between the same stage's projection and detail. Diagrams are conceptual and require project-specific professional review.

Gallery.tsx is an unmounted typed gallery. Supply only verified projects with consent, descriptive captions, stage numbers and local image paths or video URLs with posters and matching .vtt captions. Import and mount Gallery and add navigation when content exists.

## Free Render Static Site

Connect vijayavenkatesh975/BVS_Construction, branch main, as a new Static Site named bvs-construction. Leave root empty. Use `npm ci && npm run build`, publish dist, and enable auto-deploy on commit. No rewrite or secret required. Render supplies RENDER_EXTERNAL_URL to seo.mjs. For another domain set SITE_URL and use it instead of the Render URL in seo.mjs. Verify the current commit in Events and test /, /BVS.pdf, /robots.txt and /sitemap.xml.
