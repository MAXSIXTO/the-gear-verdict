# Analytics and funnel: what is wired, 2026-12-15

Site: https://the-gear-verdict-jhmqvg.freebuff.site
GA4 measurement ID: `G-NWVEETW3GG` (set in `site-config.js` as `GA4_ID`).
Script: `assets/main.js` (loads gtag when `GA4_ID` matches `G-...`).

## What `assets/main.js` sends to GA4

| Event | When it fires | Parameters |
|---|---|---|
| `page_view` | Every page load (gtag `config` sends it) | GA4 defaults |
| `product_card_view` | Half of a `.verdict` or `.product` card is on screen (once per card) | `product_title`, `page_path` |
| `product_card_click` | Click on an Amazon link inside a pick card, or on a `.cta` button | `asin`, `product_title`, `position`, `page_path` |
| `outbound_affiliate_click` | Click on any `amazon.com` link | `asin`, `product_title`, `position`, `page_path` |
| `comparison_open` | A `<details class="cmp">` table is opened | `table_name`, `page_path` |
| `scroll_90` | Reader passes 90% of the page (once) | `page_path` |
| `signup` | The email form reports success | `source` (form `data-source`) |

ASIN comes from `data-asin` when the link has it, else from `/dp/<ASIN>` in the URL.
Product title comes from `data-product-title` when the link has it, else from the card heading.
`position` comes from `data-position` (`top-pick`, `compare-1`, ...); the headphones page has no
`data-*` attributes, so its clicks send the ASIN and card label only.

## Funnel stages and where each number comes from

1. Page view: GA4 `page_view` (auto).
2. Card read: GA4 `product_card_view`.
3. Outbound click: GA4 `outbound_affiliate_click` (site side) and Amazon Associates click report (Amazon side).
4. Signup: GA4 `signup` (site side) and the Brevo list (email side).
5. Email step: Brevo automation (not visible from here).
6. Sale: Amazon Associates reports, per tracking ID once the IDs exist (`docs/funnel.md`).

## Checked live on 2026-12-15 (browser on the production site)

- gtag script loaded, `dataLayer` had `js` and `config G-NWVEETW3GG`, and requests to
  `google-analytics.com/g/collect?tid=G-NWVEETW3GG` returned.
- Headphones page: `product_card_view`, `outbound_affiliate_click`, `product_card_click`, `scroll_90` fired.
- Robot vacuum guide page: `comparison_open` (`table_name: "Robot vacuum for pet hair"`),
  `outbound_affiliate_click` and `product_card_click` (`asin: B0GJ5S4V78`, `position: top-pick`),
  `scroll_90` fired.
- Signup form on the robot vacuum guide: success message shown, `signup` event with
  `source: "best-robot-vacuum-for-pet-hair"` fired, Brevo endpoint replied 200.

## Not checked (needs owner access)

- GA4 reports and Realtime: the connected Google Analytics account has no accessible
  account or property, so no report could show whether `G-NWVEETW3GG` receives the hits.
  Confirm that this ID is a GA4 web data stream for the site and that the property shows
  Realtime events after a visit.
- Brevo automation: no dashboard access. The signup reached the form endpoint (HTTP 200,
  "Your subscription has been successful."), but no Day-1 checklist email arrived in
  maxmoneysix@gmail.com (inbox and spam) about 20 minutes after the tests. Check that the
  automation is active, its Day-1 wait (1 day is expected), and whether double opt-in is on.
- Amazon Associates reports: tracking IDs `maxmoneysix-20-esp`, `-vac`, `-pow`, `-sec`, `-gen`
  do not exist yet (no Associates Central access). All links keep `tag=maxmoneysix-20`.
  Until the IDs exist, Amazon clicks cannot be split by page.
- The old `docs/funnel.md` text still names the previous 8-page site
  (the-gear-verdict-12l1m3) and says no tracker is installed. Those statements are out of date;
  the per-page tracking ID table is still the plan.
