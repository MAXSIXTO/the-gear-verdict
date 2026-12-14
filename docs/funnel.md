# The funnel

Written 2026-12-12 for https://the-gear-verdict-12l1m3.freebuff.site

The site: 8 pages, 37 products, 74 Amazon link instances, every one tagged `maxmoneysix-20`.
Affiliate ID: `maxmoneysix-20`. The Associates account is **not approved yet**: it needs 3 sales in 180 days.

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
| 5 | Click to Amazon | Lands on the Amazon detail page | Arrive on the right product | Tagged link with `rel="nofollow sponsored noopener"` | Clicks are counted by Amazon, but the tag is the same on all 5 niches, so the report cannot say which page earned. Fixed in the section below. |
| 6 | Sale | Orders in the 24-hour cookie, item ships, commission posts | 3 sales in 180 days | Nothing can convert yet | The account is not approved and the site is not listed in it. Until both are true the stage is closed, not weak: 0 of 3 sales. |

## The weakest stage

**Stage 4, the product card, is the weakest stage.** It is the only place where the person
must decide, and it carries the least proof:

- 37 cards, **0 with a photo** (0%), 0 with a hard spec line.
- 5 niche pages, but the links are 36 / 18 / 10 / 8 / **2**. The security page has one
  product and two link instances, so it cannot convert like robot vacuums can.
- The hub, which is the front door, ends in **0** Amazon links. It can only pass people to a
  niche page. Every extra hop is a place to lose them.

**Stage 6 is not weak, it is shut.** A sale cannot happen at all while the account is
unapproved and the origin is not listed on the account. 3 sales in 180 days is the bar and the
count is 0. Nothing else on this page matters until that is open, which is why the owner steps
below put it first.

Two numbers are missing that would settle the question: page views (stage 2 and 3) and clicks
(stage 5, now measured). No clicks have been recorded yet, so no rate on this funnel is known.
Every figure above is a count of what is built, not of what people did.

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
| `maxmoneysix-20-esp` | Home espresso & coffee | `site/home-espresso-coffee/index.html` | 8 |
| `maxmoneysix-20-vac` | Robot vacuums & smart home | `site/robot-vacuums-smart-home/index.html` | 36 |
| `maxmoneysix-20-pow` | Portable power & solar | `site/portable-power-solar/index.html` | 18 |
| `maxmoneysix-20-sec` | Home security & smart cameras | `site/home-security-smart-cameras/index.html` | 2 |
| `maxmoneysix-20-gen` | Home backup generators | `site/home-backup-generators/index.html` | 10 |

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

**No live link changes until the IDs exist.** After the five rows exist, the retag is one
string replacement per page (`?tag=maxmoneysix-20` → the exact string of that page's row, for
example `?tag=maxmoneysix-20-esp`), followed by one deploy and a check that every link still answers
with `rel="nofollow sponsored noopener"`.
The hub has no Amazon links, so the hub ID only matters if cards are added there later.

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

## The one thing that blocks everything

Amazon only counts traffic for a site that is listed on the owner's account. That step is the
owner's, not mine.

1. Associates Central → **Account Settings** → **Manage Your Websites** → **Add Website**.
2. Paste `https://the-gear-verdict-12l1m3.freebuff.site` — the origin only, no path, no trailing slash.
3. Save, and wait until the site shows as approved before posting a single link.

If Amazon asks for a description or topics, answer: independent product reviews and comparisons —
robot vacuums and smart home, espresso and coffee, portable power and solar, home security cameras,
home backup generators.

Checked 2026-12-12: all 8 live pages return 200, every page carries
`https://the-gear-verdict-12l1m3.freebuff.site` as its canonical, the sitemap lists all 8 URLs on
that same origin, `robots.txt` points at that sitemap, every page carries the disclosure twice, and
all 74 Amazon links carry `tag=maxmoneysix-20` with `rel="nofollow sponsored noopener"`. Nothing to
fix on the site for this step.

## What is not measured yet

Page views and video views, so stages 1, 2, 3 and 4 have no numbers. Amazon cannot see them and the
site loads no tracker (house rule: no third-party script). A free, cookieless analytics script on
the site would fill stages 2 and 3, and platform view counts cover stage 1. Both are optional and
neither is installed.

## Owner steps, in this order

1. Add the site origin to **Manage Your Websites** (the three lines above). Nothing else works first.
2. Create the five tracking IDs in **Manage Your Tracking IDs**.
3. Tell me the week the IDs are live. I retag the 74 links, deploy, and verify.
4. Post the first video or pin, with "link in bio" pointing at the hub or the best niche page.
5. After 3 days, download the Tracking ID Summary and open the dashboard. The first report tells
   us whether the card or the niche page loses more people.

## Free options, not done

- Cloudflare Web Analytics or GA4 (free) for page views on stages 2 and 3. Needs a snippet on
  every page; the site currently loads no third-party script.
- Post-approval, Amazon SiteStripe and the "Link Type" report add nothing here; the tracking ID
  report already answers the question.
