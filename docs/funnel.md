# The funnel

Updated 2026-12-15 for https://the-gear-verdict-jhmqvg.freebuff.site
(supersedes the 2026-12-12 version)

The site: 15 pages, 107 Amazon link instances, every one tagged `maxmoneysix-20` with
`rel="sponsored nofollow noopener"`.
Affiliate ID: `maxmoneysix-20`. The Associates account is **not approved yet**: it needs 3 sales in 180 days.

## In one line

A person sees a video or a pin, opens a page, picks a niche, reads a product card, clicks
a tagged Amazon link, and buys. Six stages. Each one can lose the person. Page views, card
reads, link clicks and signups now leave a number in GA4; Amazon reports clicks and sales
per tracking ID once the per-page IDs exist.

## The pages

| Group | Page (file in `site/`) | Amazon links | Named products | Signup form |
|---|---|---|---|---|
| Hub | `index.html` | 0 | 0 | yes |
| Niche | `robot-vacuums-smart-home.html` | 36 | 18 | yes |
| Niche | `portable-power-solar.html` | 18 | 9 | yes |
| Niche | `home-backup-generators.html` | 10 | 5 | yes |
| Niche | `home-espresso-coffee.html` | 8 | 4 | yes |
| Niche | `home-security-smart-cameras.html` | 2 | 1 | yes |
| Article | `headphones-under-100.html` | 4 | 3 cards | yes |
| Guide | `best-robot-vacuum-for-pet-hair.html` | 6 | 5 | yes |
| Guide | `best-generator-for-a-refrigerator.html` | 6 | 5 | yes |
| Guide | `best-portable-power-station-for-a-refrigerator.html` | 6 | 5 | yes |
| Guide | `portable-power-station-vs-generator.html` | 6 | 5 | yes |
| Guide | `how-much-to-spend-on-an-espresso-machine.html` | 5 | 4 | yes |
| Checklist | `gear-check.html` | 0 | 0 | yes |
| Info | `about.html` | 0 | 0 | yes |
| Info | `privacy.html` | 0 | 0 | yes |

Total: 107 links, 15 signup forms (one on every page). Product names repeat between a niche
page and its guide, so the counts are per page, not distinct products.

## The six stages

| # | Stage | What the person does | The goal of the stage | What exists now | Where it leaks today |
|---|-------|----------------------|-----------------------|-----------------|----------------------|
| 1 | Video or pin | Watches a short video, or taps a pin | Leave the feed for the site | Captions say "link in bio"; no link in the caption (house rule) | No view count, no profile-tap count. 0 measured. |
| 2 | Page on the site | Opens the hub or a niche page | Understand the promise in 5 seconds, pick a niche | Hub with category tiles and one top pick each | GA4 `page_view` counts visits. No photo on the hub cards, so the promise is words only. |
| 3 | Niche page or guide | Compares the picks in one category | Choose one product | Leaderboard, picks, method note, openable comparison table on the 5 guides | Link counts are uneven: 36 on robot vacuums, 2 on security cameras, 0 on the hub. |
| 4 | Product card | Reads one card and decides | Click the button | Role label, one-line verdict, evidence numbers, one button | Only the headphones page has card drawings (simple line art, not photos). No typed price is allowed by house rule, so the card asks for a click with the least proof of any stage. |
| 5 | Click to Amazon | Lands on the Amazon detail page | Arrive on the right product | Tagged link with `rel="sponsored nofollow noopener"` | GA4 `outbound_affiliate_click` counts every click. All 107 links still use one tag (`maxmoneysix-20`), so Amazon cannot say which page earned until the per-page IDs exist. |
| 6 | Sale | Orders in the 24-hour cookie, item ships, commission posts | 3 sales in 180 days | Nothing can convert yet | The account is not approved and the site is not listed in it. Until both are true the stage is closed: 0 of 3 sales. |

## The weakest stage

**Stage 4, the product card, is the weakest stage.** It is the only place where the person
must decide, and it carries the least proof:

- The headphones page has 3 product cards with simple drawings, no photos. The niche pages
  and guides show product names in tables and pick lists, not photo cards.
- Link counts are 36 / 18 / 10 / 8 / **2** across the five niche pages. The security page
  has 1 product and 2 links, so it cannot earn like robot vacuums can.
- The hub, which is the front door, ends in **0** Amazon links. It can only pass people to a
  niche page. Every extra hop is a place to lose them.

**Stage 6 is not weak, it is shut.** A sale cannot happen while the account is unapproved and
the site origin is not listed on the account. 3 sales in 180 days is the bar and the count
is 0. Nothing else on this page matters until that is open, which is why the owner steps
below put it first.

Every figure above is a count of what is built, not of what people did. GA4 is now installed,
so stage 2 and 3 numbers exist in the GA4 property; no report is quoted here because the
connected Google Analytics account cannot read that property (see `docs/analytics.md`).

## Analytics on the site: GA4 and PAGE_TAGS

### GA4

`site-config.js` holds `GA4_ID: "G-NWVEETW3GG"`. `assets/main.js` loads gtag only when that
value matches `G-...`; an empty value loads no analytics at all. Every page loads
`site-config.js` and `assets/main.js`.

What the site sends to GA4 (see `docs/analytics.md` for the full table and the custom
dimensions to register, so `asin`, `product_title`, `position`, `source` and `table_name`
show in GA4 reports):

| Event | When it fires | Parameters |
|---|---|---|
| `page_view` | Every page load (gtag `config` sends it) | GA4 defaults |
| `product_card_view` | Half of a `.verdict` or `.product` card, or a guide top pick (`a.cta`), is on screen, once per element | `product_title`, `page_path` |
| `product_card_click` | Click on an Amazon link inside a pick card, or on a `.cta` button | `asin`, `product_title`, `position`, `page_path` |
| `outbound_affiliate_click` | Click on any `amazon.com` link | `asin`, `product_title`, `position`, `page_path` |
| `comparison_open` | A `<details class="cmp">` table is opened | `table_name`, `page_path` |
| `scroll_90` | Reader passes 90% of the page, once | `page_path` |
| `signup` | The email form reports success | `source` (the form's page slug) |

So stage 2 and 3 (page views), stage 4 (card views) and stage 5 (clicks) each leave a GA4
event, and `signup` records the first step of the email funnel. Stage 1 (video and pin views)
has no tracker.

### PAGE_TAGS

`site-config.js` holds `PAGE_TAGS`, one key per page slug (15 keys, all `""` today). On load,
`applyPageTag()` in `assets/main.js` reads the slug from the path and, if that page has a
value, sets `tag=` on every Amazon link on that page. An empty value leaves the link as it
is, so no live link changes until the IDs exist. The plan below fills those five niche
values; the other pages keep `maxmoneysix-20` until new IDs are made for them.

## Make it measurable: one tracking ID per page

Amazon reports **clicks, items ordered, items shipped and earnings per tracking ID**. One
account can hold many tracking IDs, so the report becomes a per-page scoreboard for free.

The hub keeps `maxmoneysix-20`, so no existing link breaks. Each of the five niche pages gets a new
ID. The hub ID is 14 characters and each new one is 18.

Amazon's help gives **no length limit and no character list** for a tracking ID, so no length rule
has to be met here. Two facts from Amazon's own pages are what matter:

- An account can hold **100 tracking IDs** (more on request). Five is far below that.
- Amazon **adds the marketplace suffix `-20` itself**, as it does to the store ID. Its own example
  is `storeid-1-20`, so a hyphen inside the name is normal.

The saved row in the ID list is the truth. The string the list shows is the string that goes into
the link, so read the list and use it exactly, suffix included.

| Tracking ID | Page | File | Amazon links to retag |
|---|---|---|---|
| `maxmoneysix-20` | Hub (front door) | `site/index.html` | 0 (no Amazon links on the hub) |
| `maxmoneysix-20-esp` | Home espresso & coffee | `site/home-espresso-coffee.html` | 8 |
| `maxmoneysix-20-vac` | Robot vacuums & smart home | `site/robot-vacuums-smart-home.html` | 36 |
| `maxmoneysix-20-pow` | Portable power & solar | `site/portable-power-solar.html` | 18 |
| `maxmoneysix-20-sec` | Home security & smart cameras | `site/home-security-smart-cameras.html` | 2 |
| `maxmoneysix-20-gen` | Home backup generators | `site/home-backup-generators.html` | 10 |

The other 33 links (4 on the headphones page and 29 on the five guides) stay on
`maxmoneysix-20` for now, so 74 of the 107 links get a page ID.

### Where to create them

Associates Central → **Account Settings** → **Manage Your Tracking IDs** → **Add Tracking ID**.
In some accounts the section is called **Tracking IDs** and sits on the Account Settings page.
Type the name from the table. Amazon adds the `-20` suffix itself, so a saved row can read
`maxmoneysix-20-esp-20`; that row is correct, and its exact text is what goes into the links. Create
all five, then check the list shows five new rows next to the existing `maxmoneysix-20`. Send me the
five strings exactly as the list shows them.

If the option is not there before approval, create the IDs on the day approval lands. Do not
wait for clicks to grow first: a click tagged with an ID that already exists is measured, a
click tagged with an ID that does not exist is lost.

**No live link changes until the IDs exist.** After the five rows exist, put each exact string
into `PAGE_TAGS` in `site/site-config.js` (the key is the page slug, for example
`"home-espresso-coffee": "maxmoneysix-20-esp-20"`), then deploy and check that every link still
answers with `rel="nofollow sponsored noopener"` and the new `tag=`.
The code path is already live: `applyPageTag()` does the retag with no other edit.
The hub has no Amazon links, so the hub ID only matters if cards are added there later.

## Read the numbers

1. **GA4** (Explore or Realtime): page views per page, `product_card_view`,
   `product_card_click`, `outbound_affiliate_click`, `comparison_open`, `scroll_90`, `signup`.
   That covers stages 2 to 5 on the site side and stage 4 of the email funnel.
2. Associates Central → **Reports** → **Download Reports** (upper right) → **Tracking ID Summary**.
3. Pick the date range. Download the CSV/text file. Amazon writes tab-separated text; the
   script accepts tabs or commas.
4. `python3 tools/funnel_report.py report.txt --json dashboard/funnel-data.json`
5. Open `dashboard/index.html` in a browser, or serve the repo with
   `python3 -m http.server` and open `/dashboard/`.

The dashboard sits outside `site/`, so a deploy never publishes it. It also shows your commission
numbers, which must not be public. With no JSON file it says "No numbers yet" and prints no
figures at all; with the JSON it prints the leak line, the six stages and one row per tracking ID.

The script is Python 3, standard library only. It prints a table per tracking ID
(clicks, items ordered, items shipped, earnings, click-to-order rate), a plain-English leak line,
and writes the JSON the dashboard reads. If a column is missing it stops and names the column and
the headers it did find. `--sample` marks the output as fake so the dashboard prints a sample
warning.

## The one thing that blocks everything

Amazon only counts traffic for a site that is listed on the owner's account. That step is the
owner's, not mine.

1. Associates Central → **Account Settings** → **Manage Your Websites** → **Add Website**.
2. Paste `https://the-gear-verdict-jhmqvg.freebuff.site` — the origin only, no path, no trailing slash.
3. Save, and wait until the site shows as approved before posting a single link.

If Amazon asks for a description or topics, answer: independent product reviews and comparisons —
robot vacuums and smart home, espresso and coffee, portable power and solar, home security cameras,
home backup generators, headphones under $100.

Checked 2026-12-15: all 15 pages return 200, every page carries
`https://the-gear-verdict-jhmqvg.freebuff.site` as its canonical (a different URL per page),
the sitemap lists all 15 URLs on that same origin, the pages load `site-config.js` and
`assets/main.js`, all 107 Amazon links carry `tag=maxmoneysix-20` with
`rel="sponsored nofollow noopener"`, and the live GA4 tag sends `config G-NWVEETW3GG` to
`google-analytics.com`. Nothing to fix on the site for this step.

## What is not measured yet

- **Stage 1** (video and pin views, profile taps): no tracker. Platform view counts would cover it.
- **Sales per page**: all links still use one tracking ID, so Amazon reports only the total. This
  opens when the five tracking IDs above exist.
- **GA4 reports from here**: the connected Google Analytics account returned no account or
  property, so I can confirm the tag sends hits but cannot read the reports. Confirm
  `G-NWVEETW3GG` is a web stream for this site and check Realtime in the owner's GA4.
- **The Day-1 email**: the signup form reaches the Brevo endpoint (HTTP 200) and GA4 records
  `signup`, but no Day-1 checklist email arrived in maxmoneysix@gmail.com (inbox and spam)
  about 20 minutes after two test signups. Check in Brevo that the automation is on, its Day-1
  delay, and whether double opt-in is on.

## Owner steps, in this order

1. Add the site origin to **Manage Your Websites** (the three lines above). Nothing else works first.
2. Confirm `G-NWVEETW3GG` in GA4 and look at Realtime after one visit.
3. Check the Brevo automation and remove the test address `maxmoneysix+geartest@gmail.com`.
4. Create the five tracking IDs in **Manage Your Tracking IDs**.
5. Tell me the five strings as the list shows them. I paste them into `PAGE_TAGS`, deploy, and verify.
6. Post the first video or pin, with "link in bio" pointing at the hub or the best niche page.
7. After 3 days, read GA4 and download the Tracking ID Summary, then open the dashboard.
   The first report tells us whether the card or the niche page loses more people.

## Free options, not done

- Video and pin view counts: read them from the platform (TikTok, Pinterest) in the first week;
  no site change can see stage 1.
- Cloudflare Web Analytics: not installed. GA4 already covers page views, so it adds nothing here.
- Post-approval, Amazon SiteStripe and the "Link Type" report add nothing here; the tracking ID
  report already answers the question.
