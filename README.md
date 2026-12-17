# Smart Web Funnels Tools

[![Live tools](https://img.shields.io/badge/live-smartwebfunnels.com-7C3AED)](https://smartwebfunnels.com/tools/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Privacy](https://img.shields.io/badge/privacy-browser--only-137A3A)](https://smartwebfunnels.com/tools/)

Free, **browser-only** SEO and web design tools from [Smart Web Funnels](https://smartwebfunnels.com/). No accounts. Nothing you type or upload leaves your device.

This repo is the **working client-side logic** plus listing-ready copy so you can demo locally, fork, or submit tools to directories. Production UX lives on the live site.

**Want traffic?** See [`TRAFFIC.md`](TRAFFIC.md) · **Need paste-ready blurbs?** See [`LISTINGS.md`](LISTINGS.md)

## Why these tools stand out

| Advantage | What it means |
|-----------|----------------|
| Privacy-first | Schema, briefs, colours and images never hit a server |
| AU-ready | LocalBusiness schema, AUD pricing, Australian copy |
| AI-aware | Robots.txt controls for GPTBot, ClaudeBot, Perplexity, Google-Extended, etc. |
| Agency-useful | Cost calculator + brief builder feed straight into sales conversations |
| Open logic | Same JS that powers the live tools — inspectable and forkable |

## Tools and live previews

| Tool | Local demo | Live preview |
|------|------------|--------------|
| Brand colour and contrast checker | [`tools/brand-colour-contrast-checker/`](tools/brand-colour-contrast-checker/) | [Open live](https://smartwebfunnels.com/tools/brand-colour-contrast-checker/) |
| Image compressor and WebP converter | [`tools/image-compressor-webp/`](tools/image-compressor-webp/) | [Open live](https://smartwebfunnels.com/tools/image-compressor-webp/) |
| Website project brief builder | [`tools/website-brief-builder/`](tools/website-brief-builder/) | [Open live](https://smartwebfunnels.com/tools/website-brief-builder/) |
| Website cost calculator | [`tools/website-cost-calculator/`](tools/website-cost-calculator/) | [Open live](https://smartwebfunnels.com/website-cost-calculator/) |
| Local business schema generator | [`tools/local-business-schema-generator/`](tools/local-business-schema-generator/) | [Open live](https://smartwebfunnels.com/tools/local-business-schema-generator/) |
| Robots.txt generator for AI crawlers | [`tools/robots-txt-generator/`](tools/robots-txt-generator/) | [Open live](https://smartwebfunnels.com/tools/robots-txt-generator/) |
| Google snippet preview | [`tools/google-snippet-preview/`](tools/google-snippet-preview/) | [Open live](https://smartwebfunnels.com/tools/google-snippet-preview/) |

**Tools hub:** https://smartwebfunnels.com/tools/

## Where to get traffic (short version)

1. **Directories** — Wall of Tools, Find SEO Tools, SaaSHub, AlternativeTo, AI tool lists (robots.txt tool), privacy / no-login tool lists  
2. **Launches** — Product Hunt or Show HN with one hero tool (AI robots.txt or no-upload image compressor)  
3. **SEO content** — one article per tool targeting “block GPTBot”, “website cost Australia”, “LocalBusiness schema”, etc.  
4. **Communities** — Reddit (`r/SEO`, `r/WordPress`, `r/webdev`), Indie Hackers, AU SMB / agency groups  

Full playbook + 2-week plan: **[`TRAFFIC.md`](TRAFFIC.md)**  
Copy-paste taglines & descriptions: **[`LISTINGS.md`](LISTINGS.md)**

## What’s in the repo

```
assets/js/tools.js          # schema, robots.txt, SERP snippet
assets/js/tools-design.js   # colour / WCAG, WebP compressor, brief builder
assets/js/calculator.js     # AUD website cost estimate
assets/css/tools.css        # demo UI
tools/*/index.html          # one page per tool
LISTINGS.md                 # directory submission copy
TRAFFIC.md                  # traffic & outreach channels
```

## Run locally

```bash
open index.html
# or
npx serve .
```

## Source

Extracted from the Smart Web Funnels WordPress theme. Live product: [smartwebfunnels.com](https://smartwebfunnels.com/).

## License

MIT — see [`LICENSE`](LICENSE).
