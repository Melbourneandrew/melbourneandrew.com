# [melbourneandrew.com](https://melbourneandrew.com/)

My personal website, built with Astro.

Run locally with Node.js 22.23.4 or newer.

```sh
npm ci
npm run dev
```

Edit the [project catalog](src/data/projects.yaml) or the [homepage content](src/data/home.yaml).

## Writing

Add one Markdown file in [src/content/writing](src/content/writing). The filename
sets the permanent URL, so keep it stable after publishing. Begin with YAML
front matter like this, then write the article in Markdown.

```yaml
---
title: "Article title"
description: "A short description for search and sharing."
date: 2026-12-01
image: "https://example.com/share.png"
---
```

Use Markdown images in the body and label fenced code blocks with their language.
The homepage shows the three newest articles. The [writing archive](/src/pages/writing/index.astro)
lists all articles newest first.

## Blog migration

The main deployment does not change the old blog. After verifying the new
article URLs in production, deploy the separate redirect Worker with
`npx wrangler deploy --config ops/blog/wrangler.jsonc`. This replaces the
existing melbourneandrew-blog Worker. Retire deployments from the old repo
to avoid overwriting the redirects.

## Reading site retirement plan

After the homepage change is live, remove the reading subdomain’s icon route
from the portfolio Worker configuration and verify the route is gone in Cloudflare.
Detach the `reading.melbourneandrew.com` custom domain from the separate
`melbourneandrew-reading` Worker. Disable any public workers.dev URL and
verify the old addresses no longer serve the list. Keep the reading-list
repository and Worker version for rollback. Its current Wrangler configuration
would reattach the domain on deployment, so retire that deployment workflow too.
