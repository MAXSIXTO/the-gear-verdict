# The Gear Verdict

Independent product reviews and comparisons for home and tech gear.

Live site: https://the-gear-verdict-jhmqvg.freebuff.site

The files in `site/` are the current site. A deploy of this repository serves exactly
what the live URL above serves: home, the headphones comparison, the free 7-point
check, privacy, about, the five category pages and the five buying guides.

## What this repository holds

- `site/` — the current 15-page site, plus one stylesheet, one script, `site-config.js`,
  `favicon.svg`, `robots.txt` and `sitemap.xml`.
- `deploy/worker.js` — a six-line worker that hands every request to the uploaded assets.
- `freebuff-manifest.json` — the deploy manifest for the host.

That is all. There is no build step and no tooling here: the files in `site/` are
edited directly and uploaded as they are.

## The 15 pages in `site/`

- `index.html` — home
- `headphones-under-100.html` — headphones under $100
- `gear-check.html` — the free 7-point gear check
- `about.html` — about this site and how we choose
- `privacy.html` — privacy
- `home-backup-generators.html` — category: home backup generators
- `home-espresso-coffee.html` — category: home espresso and coffee
- `home-security-smart-cameras.html` — category: home security and smart cameras
- `portable-power-solar.html` — category: portable power and solar
- `robot-vacuums-smart-home.html` — category: robot vacuums and smart home
- `best-generator-for-a-refrigerator.html` — guide: backup generator for a refrigerator
- `how-much-to-spend-on-an-espresso-machine.html` — guide: how much to spend on an espresso machine
- `best-portable-power-station-for-a-refrigerator.html` — guide: power station for a refrigerator
- `portable-power-station-vs-generator.html` — guide: power station vs generator
- `best-robot-vacuum-for-pet-hair.html` — guide: robot vacuum for pet hair

## Rules the pages follow

- Every Amazon link is `https://www.amazon.com/dp/ASIN/?tag=maxmoneysix-20` with
  `rel="nofollow sponsored noopener"` and the label "Check Current Price on Amazon".
- Every page carries "As an Amazon Associate I earn from qualifying purchases." at the
  top and in the footer.
- No price, no rating, no marketplace badge, no Amazon-hosted image.
- One third-party script only: Google Analytics 4. The measurement ID (`G-NWVEETW3GG`)
  is the single constant `GA4_ID` in `site/site-config.js`, and `site/assets/main.js`
  loads GA4 only when that constant is set. Change it there and every page follows.
  The same file holds the signup form endpoint. The custom events are
  `outbound_affiliate_click`, `product_card_click`, `product_card_view`, `video_play`,
  `site_search`, `scroll_90` and `comparison_open`.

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
