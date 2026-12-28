# BVS deployment

Use the existing [Render Static Site](https://dashboard.render.com/static/srv-dcoflb4s728c738vqpd0) linked to vijayavenkatesh975/BVS_Construction main. Root is empty. Build with `npm ci && npm run build`, publish dist, auto-deploy on commit. Do not create another resource.

seo.mjs writes a separate card/index.html and metadata after Vite. All other navigation uses fragments, so no SPA rewrite is necessary. Verify the Render deploy commit against GitHub and check /, /card/, /BVS.pdf, /BVS-ta.pdf, /BVS.vcf, /robots.txt and /sitemap.xml. Search Console ownership verification and indexing are separate actions for the owner.
