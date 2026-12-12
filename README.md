# The Gear Verdict

Independent product reviews and comparisons for home and tech gear.

Live site: https://the-gear-verdict-12l1m3.freebuff.site

## What this repository holds

- `site/` — the public site: eight pages, one stylesheet, `robots.txt`, `sitemap.xml`.
- `deploy/worker.js` — a six-line worker that hands every request to the uploaded assets.
- `freebuff-manifest.json` — the deploy manifest for the host.

That is all. There is no build step and no tooling here: the files in `site/` are
edited directly and uploaded as they are.

## Rules the pages follow

- Every Amazon link is `https://www.amazon.com/dp/ASIN/?tag=maxmoneysix-20` with
  `rel="nofollow sponsored noopener"` and the label "Check Current Price on Amazon".
- Every page carries "As an Amazon Associate I earn from qualifying purchases." at the
  top and in the footer.
- No price, no rating, no marketplace badge, no Amazon-hosted image.
- No third-party script, font or tracker. The analytics block ships empty and sends
  nothing.

## Deploy

Upload `site/` with the manifest. Nothing to compile.
