# Production preview performance

Run node audit.mjs after npm run build. The headless Edge Lighthouse mobile audit on the local static preview measured 85 performance, 100 accessibility, 100 best practices and 100 SEO. LCP was 1.6 seconds and CLS was 0. Initial CSS was 18.43 kB (6.03 kB gzip), initial JS was 293.73 kB (91.36 kB gzip). ScrollTrigger, GSAP, jsPDF and html2canvas are separate chunks. The first audit showed a 0.178 layout shift in the hero. Reserved model space, font preload and mobile grid alignment removed it on retest.

The performance score is under the 90 target. These are lab observations. Hosting latency, low-end devices and actual visitor INP need field measurements. An automated accessibility score does not establish WCAG conformance.
