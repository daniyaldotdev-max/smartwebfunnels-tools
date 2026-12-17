# Smart Web Funnels Tools

Working client-side logic for the free tools on [smartwebfunnels.com](https://smartwebfunnels.com/). Each folder is a standalone HTML demo you can open locally; the **Live preview** links open the production tool on the site.

## Tools and live previews

| Tool | Local demo | Live preview |
|------|------------|--------------|
| Brand colour and contrast checker | [`tools/brand-colour-contrast-checker/`](tools/brand-colour-contrast-checker/) | [smartwebfunnels.com/tools/brand-colour-contrast-checker/](https://smartwebfunnels.com/tools/brand-colour-contrast-checker/) |
| Image compressor and WebP converter | [`tools/image-compressor-webp/`](tools/image-compressor-webp/) | [smartwebfunnels.com/tools/image-compressor-webp/](https://smartwebfunnels.com/tools/image-compressor-webp/) |
| Website project brief builder | [`tools/website-brief-builder/`](tools/website-brief-builder/) | [smartwebfunnels.com/tools/website-brief-builder/](https://smartwebfunnels.com/tools/website-brief-builder/) |
| Website cost calculator | [`tools/website-cost-calculator/`](tools/website-cost-calculator/) | [smartwebfunnels.com/website-cost-calculator/](https://smartwebfunnels.com/website-cost-calculator/) |
| Local business schema generator | [`tools/local-business-schema-generator/`](tools/local-business-schema-generator/) | [smartwebfunnels.com/tools/local-business-schema-generator/](https://smartwebfunnels.com/tools/local-business-schema-generator/) |
| Robots.txt generator for AI crawlers | [`tools/robots-txt-generator/`](tools/robots-txt-generator/) | [smartwebfunnels.com/tools/robots-txt-generator/](https://smartwebfunnels.com/tools/robots-txt-generator/) |
| Google snippet preview | [`tools/google-snippet-preview/`](tools/google-snippet-preview/) | [smartwebfunnels.com/tools/google-snippet-preview/](https://smartwebfunnels.com/tools/google-snippet-preview/) |

Tools hub on the live site: [https://smartwebfunnels.com/tools/](https://smartwebfunnels.com/tools/)

## What’s included

- **`assets/js/tools.js`** — schema JSON-LD, robots.txt, and SERP snippet logic  
- **`assets/js/tools-design.js`** — colour contrast / palette, image → WebP, brief builder  
- **`assets/js/calculator.js`** — website cost estimate from package pricing rules  
- **`assets/css/tools.css`** — lightweight UI so demos are usable out of the box  
- **`tools/*/index.html`** — one self-contained page per tool  

All tools run in the browser. Images and form answers are not uploaded.

## Run locally

```bash
# From this repo root
open index.html
# or serve it
npx serve .
```

Then open any tool under `tools/`, or use the hub at `index.html`.

## Source

Extracted from the Smart Web Funnels WordPress theme (`parts/tool-*.php`, `parts/calculator.php`, and matching JS). Production UX and copy live on [smartwebfunnels.com](https://smartwebfunnels.com/).
