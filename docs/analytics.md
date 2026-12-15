# Analytics and funnel: what is wired, 2026-12-15

Site: https://the-gear-verdict-jhmqvg.freebuff.site
GA4 measurement ID: `G-NWVEETW3GG` (set in `site-config.js` as `GA4_ID`).
Script: `assets/main.js` (loads gtag when `GA4_ID` matches `G-...`).

## What `assets/main.js` sends to GA4

| Event | When it fires | Parameters |
|---|---|---|
| `page_view` | Every page load (gtag `config` sends it) | GA4 defaults |
| `product_card_view` | Half of a `.verdict` or `.product` card, or a guide top pick (`a.cta`), is on screen (once per element) | `product_title`, `page_path` |
| `product_card_click` | Click on an Amazon link inside a pick card, or on a `.cta` button | `asin`, `product_title`, `position`, `page_path` |
| `outbound_affiliate_click` | Click on any `amazon.com` link | `asin`, `product_title`, `position`, `page_path` |
| `comparison_open` | A `<details class="cmp">` table is opened | `table_name`, `page_path` |
| `scroll_90` | Reader passes 90% of the page (once) | `page_path` |
| `signup` | The email form reports success | `source` (form `data-source`) |

ASIN comes from `data-asin` when the link has it, else from `/dp/<ASIN>` in the URL.
Product title comes from `data-product-title` when the link has it, else from the card heading.
`position` comes from `data-position` (`top-pick`, `compare-1`, ...). All 107 Amazon links now
carry all three attributes, including the 4 links on the headphones page
(`hero` for the verdict button, `1` to `3` for the three product cards).

## GA4 custom dimensions to register

Event parameters only show as columns in GA4 reports after you register them as custom
dimensions. Do this once in the owner's GA4 property (`G-NWVEETW3GG`):

**Admin** (gear icon, bottom left) → **Data display** → **Custom definitions** →
**Create custom dimension**. Scope: **Event**. Name: any clear label. Event parameter: the exact
name below (lower case, underscore). Description: optional. Then **Save**.

| Dimension name | Scope | Event parameter (exact) | Events it goes on |
|---|---|---|---|
| ASIN | Event | `asin` | `outbound_affiliate_click`, `product_card_click` |
| Product title | Event | `product_title` | `product_card_view`, `product_card_click`, `outbound_affiliate_click` |
| Position | Event | `position` | `product_card_click`, `outbound_affiliate_click` |
| Signup source | Event | `source` | `signup` |
| Comparison table | Event | `table_name` | `comparison_open` |

`page_path` needs no custom dimension: GA4 records it on every event already, as
**Page path** (Page location) in the standard reports.

New dimensions can take up to 24–48 hours before they show in standard reports; the
**Explore** reports show them right away. Custom dimensions do not fill backwards for earlier
hits.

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
  `scroll_90` fired; the top-pick button now fires `product_card_view`
  (`product_title: "ECOVACS DEEBOT T90 Pro Omni"`) too.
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
- `docs/funnel.md` describes the funnel stages and the per-page tracking ID plan for this site.
