# Architecture rules

- Keep case study narratives in `src/data/caseStudies.ts` and reuse project assets, links and stacks from the bilingual portfolio content; this avoids divergent project inventories.
- Pair case study routes under `/projects/:slug` and `/es/projects/:slug`, preserving the slug when switching language; each pair owns its canonical and reciprocal hreflang URLs.
- Use the shared Helmet-backed SEO component for route metadata and structured data, with static site metadata retained as a social-crawler fallback; client-rendered route tags are not server-rendered previews.
- Treat case study business metrics as attributed historical reports, not live or independently audited totals; distinguish demonstrated product capabilities from measured user outcomes.
