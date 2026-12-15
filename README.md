# The Gear Verdict

Independent product reviews and comparisons for home and tech gear.

Live site: https://the-gear-verdict-jhmqvg.freebuff.site

The live site is the funnel site: home, the headphones comparison, the free 7-point check,
privacy, the five category pages, the five buying guides and the about page. The files in
`site/` are the older version of the same brand and are kept for reference. They are not
what the live site serves.

## What this repository holds

- `site/` — the older version of the site: eight pages, one stylesheet, `robots.txt`, `sitemap.xml`.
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
- One third-party script only: Google Analytics 4, loaded from `site/assets/analytics.js`.
  The measurement ID (`G-NWVEETW3GG`) is a single constant at the top of that file. Change
  it there and every page follows. The custom events are `outbound_affiliate_click`,
  `product_card_click`, `product_card_view`, `video_play`, `site_search`, `scroll_90` and
  `comparison_open`.

## Deploy

Upload `site/` with the manifest. Nothing to compile.

## Run the funnel report and open the dashboard

`docs/funnel.md` names the six funnel stages, the tracking ID per page and where to create them.

1. In Associates Central, open Reports → Download Reports → Tracking ID Summary and download the file.
2. Run the script on it:

```
python3 tools/funnel_report.py report.txt --json dashboard/funnel-data.json
```

3. Open `dashboard/index.html` in a browser. It prints the leak line, the six stages and one row per
   tracking ID. With no `funnel-data.json` it says "No numbers yet" and shows no figures.

The script uses only the Python standard library. A fake report for a test run is in
`tools/samples/sample-associates-report.csv`; add `--sample` so the dashboard marks those numbers as
fake. The dashboard sits outside `site/`, so a deploy never publishes it.
