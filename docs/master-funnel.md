# Master funnel

The Gear Verdict is built as one funnel, not as a set of pages.

- **The hub is the front door.** `site/index.html` lists every comparison, names the
  current top pick in each, and sends the reader into one category. No other page
  competes for that job.
- **Each niche page is a funnel.** `site/home-backup-generators/`,
  `site/home-espresso-coffee/`, `site/home-security-smart-cameras/`,
  `site/portable-power-solar/` and `site/robot-vacuums-smart-home/` each answer one
  question: which product should I buy in this category.
- **Each product card is the decision point.** Role label, one-line verdict, the
  evidence numbers behind it, and one button.
- **Every path ends at a tagged Amazon link.**
  `https://www.amazon.com/dp/ASIN/?tag=maxmoneysix-20`, `rel="nofollow sponsored noopener"`.
  There is no second destination: no brand shop, no reseller, no marketplace seller.

The order inside a funnel is deliberate: picks first (three cards), then the
side-by-side comparison, then the rest of the shortlist, then the method note. The
reader who wants one answer gets it above the fold. The reader who wants the whole
field scrolls one screen.

## Done

- The site lives in its own repo and its own URL. Brand and origin are clean.
- Design pass v2 in `site/assets/styles.css`: role-led pick cards with a 4:3 frame
  per product, a compact leaderboard table with rank markers, a hub grid that reads
  as a catalogue, and a 50 px primary button on every card. Checked at 390 px and
  1280 px: no sideways scroll.
- Design notes in `docs/design-notes.md`, taken from Wirecutter, Vacuum Wars and
  Coffee Chronicler.
- Photo manifest in `site/assets/products/manifest.json` for all 37 products, and
  the rights record in `docs/image-rights.md`.

## Next

1. **Photos.** 0 of 37 products have a licensed photo. Every brand press page we
   probed was missing or blocked. The owner supplies the press pack and its terms
   line, then the image drops into `site/assets/products/<ASIN>.jpg` and the card
   gains `<img class="pcard-img">` plus a credit line.
2. **Specs.** The cards carry evidence numbers (videos, views, creators), not
   product specs, because the site holds no spec data. A spec field per product
   would let each card show two hard numbers, as the studied sites do.
3. **Landing copy per niche.** Each niche page should open with the one sentence a
   buyer would say out loud, then the three picks.
