# Design notes

Studied 12 December 2026. Three sites that earn in these niches, and what their
product cards and page layout do that makes a reader trust them and click.

- Wirecutter, "The Best Robot Vacuums of 2026" and "The Best Vacuum Cleaners of 2026"
  - https://www.nytimes.com/wirecutter/reviews/best-robot-vacuum
  - https://www.nytimes.com/wirecutter/reviews/best-vacuum-cleaner
- Vacuum Wars, "Best Robot Vacuum 2026" and "Top 10 Best Cordless Vacuums of 2026"
  - https://vacuumwars.com/vacuum-wars-best-robot-vacuums
  - https://vacuumwars.com/vacuum-wars-best-cordless-vacuums
- Coffee Chronicler, "The 7 Best Home Espresso Machines in 2026"
  - https://coffeechronicler.com/gear/espresso-machines

We took the patterns. We copied no words, no scores and no images.

## The ten patterns

1. **The answer comes before the argument.** All three open with a short block of
   picks above the fold: Wirecutter "Everything we recommend", Vacuum Wars
   "BEST OVERALL / BEST VALUE / BEST BUDGET", Coffee Chronicler "Straight to the
   Point". A reader gets the choice in one screen and the evidence after it.

2. **The card is labelled by role, not by rank.** "Top pick", "Also great",
   "Best value", "BEST OVERALL". A rank says who won. A role says which reader the
   product is for, so a second and third card still earn clicks.

3. **Order inside the card: role, verdict, name, price, button.** The one-line
   verdict sits directly under the role label, in plain words ("This reliable,
   effective, easy-to-use... will work well for most people in most homes").
   The product name follows as the link to the full review.

4. **The photo is one product, one neutral frame, same ratio every time.**
   Studio or light background, product fills most of the frame, no text baked into
   the image, no props. A consistent crop makes a small machine and a big machine
   look comparable. The outline stays whole; detail shots live further down.

5. **Specs are compressed to the two or three numbers that decide it.**
   Vacuum Wars: "15.9 pounds", "93% of embedded sand", "57 mm threshold".
   A spec list is not a card. If a number does not change the decision, it belongs
   in the comparison table below.

6. **A score is one short token, or there is no score at all.** Vacuum Wars prints
   "★ 4.59" next to the name. Wirecutter prints no number and leans on the verdict
   sentence. Both work because the choice is consistent across the page.

7. **Price is a route, not a table.** Wirecutter "Buying options: $150 from Amazon".
   Vacuum Wars "See it at Amazon" beside the price. The card tells you where the
   live price is and sends you there. Nobody prints a price table that will be
   wrong by Friday.

8. **Two links per card, never three.** Buy ("See it at Amazon", "Buying options")
   and learn ("Read the full review"). The buy link is the visual primary; the
   review link is quiet text.

9. **Trust furniture is visible, not claimed in a footer.** "Independently tested.
   Never sponsored", an author byline with credentials, a "Last updated" date and
   a changelog. The reader can see who wrote it and when it changed.

10. **The long table sits below the cards.** Rank, score, price, one thumbnail per
    row. It serves the reader who wants the whole field, after the card has already
    answered the question.

## What we adopt

- Role-led cards: "Our top pick" / "Also great" / "Budget pick" above a one-line
  verdict, then the name, then the button.
- One consistent photo frame: 4:3, product centred, whole outline, light background.
- Two or three hard specs per card, taken from what we already hold, written as
  numbers with units.
- A visible photo credit under every photo, and an alt text that names the model.
- "Last updated" line per page, and the method paragraph kept short.
- One primary button per card, "Check Current Price on Amazon", at least 48 px tall.

## What we do not adopt

- Their copy, their verdicts, their scores, their photos.
- Invented ratings or "best seller" style badges. Our house rules forbid them.
- A price table. Our house rules forbid printing a price at all; the pattern we
  keep is "the price lives on Amazon", carried by the button label.
- Star scores. We have creator evidence, not lab tests, so we show evidence counts
  and a plain verdict instead of a rating.

## House constraints that shape the card

- Amazon links only, `https://www.amazon.com/dp/ASIN/?tag=maxmoneysix-20`, with
  `rel="nofollow sponsored noopener"`.
- The disclosure sentence appears at the top and in the footer of every page.
- No price, no rating, no marketplace badge, no Amazon-hosted image.
- Photos are local files in `site/assets/products/`, 4:3, under 120 KB each.
