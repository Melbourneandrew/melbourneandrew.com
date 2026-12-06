# melbourneandrew.com

Andrew Melbourne’s portfolio, built as static HTML with Astro. The homepage, software archive, project details, biography and 404 page share one responsive design. Edit projects in `src/data/projects.yaml`.

Use Node 22.23.4 or newer. Run `npm ci`, then `npm run dev`. Run `npm run check` and `npm run build` before deploying with `npm run deploy:worker`.

Cloudflare serves the portfolio on the apex domain. The additional routes in wrangler.jsonc serve only the shared favicon for Blog, Reading, Freewrite and Lorem Ipsum. Edit public/favicon.svg to update them all. The X player loads only on its project detail page.
