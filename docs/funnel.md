# The funnel

Written 2026-12-12 for https://the-gear-verdict-12l1m3.freebuff.site

The site: 8 pages, 37 products, 74 Amazon link instances, every one tagged `maxmoneysix-20`.
The original store ID is `maxmoneysix-20`. The five category tracking IDs below were verified in Associates Central.

## In one line

A person sees a video or a pin, opens a page, picks a niche, reads a product card, clicks
a tagged Amazon link, and buys. Six stages. Each one can lose the person, and today only
two of the six leave a number behind.

## The six stages

| # | Stage | What the person does | The goal of the stage | What exists now | Where it leaks today |
|---|-------|----------------------|-----------------------|-----------------|----------------------|
| 1 | Video or pin | Watches a short video, or taps a pin | Leave the feed for the site | Captions say "link in bio"; no link in the caption (house rule) | No view count, no profile-tap count. 0 measured. |
| 2 | Page on the site | Opens the hub or a niche page | Understand the promise in 5 seconds, pick a niche | Hub with 5 category tiles and one top pick each | No page-view count. No photo and no price on any card, so the promise is words only. |
| 3 | Niche page | Compares the picks in one category | Choose one product | Leaderboard, picks, method note | Sizes are uneven: 36 of the 74 links are on robot vacuums, 2 on security cameras, and the hub itself has 0 Amazon links. A short page cannot earn like a long one. |
| 4 | Product card | Reads one card and decides | Click the button | Role label, one-line verdict, evidence numbers, one button | 0 of 37 cards have a photo. 0 of 37 have a spec line. No price is allowed by house rule, so the card asks for a click with the least proof of any stage. |
| 5 | Click to Amazon | Lands on the Amazon detail page | Arrive on the right product | Tagged link with `rel="nofollow sponsored noopener"` | Clicks are counted by Amazon, but the tag is the same on all 5 niches, so the report cannot say which page earned. Per-category attribution becomes available after the corresponding links are updated. |
| 6 | Sale | Orders through Amazon, item ships, commission posts | Measure qualifying orders and earnings | Associates Central reports orders, shipped items and earnings | Load a Tracking ID Summary to see actual results. |

## The weakest stage

**Stage 4, the product card, is the weakest stage.** It is the only place where the person
must decide, and it carries the least proof:

- 37 cards, **0 with a photo** (0%), 0 with a hard spec line.
- 5 niche pages, but the links are 36 / 18 / 10 / 8 / **2**. The security page has one
  product and two link instances, so it cannot convert like robot vacuums can.
- The hub, which is the front door, ends in **0** Amazon links. It can only pass people to a
  niche page. Every extra hop is a place to lose them.

Page views and Amazon clicks would help quantify where readers drop off. Calculate the rates once both sources have reported data.

## Make it measurable: one tracking ID per page

Amazon reports **clicks, items ordered, items shipped and earnings per tracking ID**. One
account can hold many tracking IDs, so the report becomes a per-page scoreboard for free.

All current links use the original `maxmoneysix-20` tag. Amazon appended its U.S. `-20` suffix to each submitted category name. The table contains the full IDs shown in Associates Central.

| Tracking ID | Page | File | Amazon links to retag |
|---|---|---|---|
| `maxmoneysix-20` | Hub (front door) | `site/index.html` | 0 (no Amazon links on the hub) |
| `maxmoneysix-20-esp-20` | Home espresso & coffee | `site/home-espresso-coffee/index.html` | 8 |
| `maxmoneysix-20-vac-20` | Robot vacuums & smart home | `site/robot-vacuums-smart-home/index.html` | 36 |
| `maxmoneysix-20-pow-20` | Portable power & solar | `site/portable-power-solar/index.html` | 18 |
| `maxmoneysix-20-sec-20` | Home security & smart cameras | `site/home-security-smart-cameras/index.html` | 2 |
| `maxmoneysix-20-gen-20` | Home backup generators | `site/home-backup-generators/index.html` | 10 |

### Verify the IDs in Amazon

Open Associates Central → **Account Settings** → **Manage Your Tracking IDs**. The list shows
the original ID and all five category IDs. Use the complete values in the table for any future
link updates. The live audit found 74 links using the original tag across the five category pages.

## Read the numbers

1. Associates Central → **Reports** → **Download Reports** (upper right) → **Tracking ID Summary**.
2. Pick the date range. Download the CSV/text file. Amazon writes tab-separated text; the
   script accepts tabs or commas.
3. `python3 tools/funnel_report.py report.txt --json dashboard/funnel-data.json`
4. Open `dashboard/index.html` in a browser, or serve the repo with
   `python3 -m http.server` and open `/dashboard/`.

The dashboard sits outside `site/`, so a deploy never publishes it. It also shows your commission
numbers, which must not be public. With no JSON file it says "No numbers yet" and prints no
figures at all; with the JSON it prints the leak line, the six stages and one row per tracking ID.

The script is Python 3, standard library only. It prints a table per tracking ID
(clicks, items ordered, items shipped, earnings, click-to-order rate), a plain-English leak line,
and writes the JSON the dashboard reads. If a column is missing it stops and names the column and
the headers it did find. `--sample` marks the output as fake so the dashboard prints a sample
warning.

## Site registration

Amazon confirmed the website list update on 2026-12-12 and displayed
`https://the-gear-verdict-12l1m3.freebuff.site` in the saved list. To review it, open Associates Central
→ **Account Settings** → **Edit Your Website, Mobile App, and Alexa Skill List**.

## What is not measured yet

Page views and video views, so stages 1, 2, 3 and 4 have no numbers. Amazon cannot see them and the
site loads no tracker (house rule: no third-party script). A free, cookieless analytics script on
the site would fill stages 2 and 3, and platform view counts cover stage 1. Both are optional and
neither is installed.

## Collect the first report

1. Download the Tracking ID Summary from Associates Central.
2. Load the report in the dashboard. While all links use the original tag, its row represents
   aggregate activity across the site.
3. For page views and visits, [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/about/)
   is a free option. It needs a JavaScript beacon on this host, and the site's current policy
   excludes third-party scripts.
