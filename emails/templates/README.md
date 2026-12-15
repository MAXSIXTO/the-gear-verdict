# Brevo email templates (ready to paste)

Written 2026-12-15. Source text: `emails/welcome-sequence.txt`.
The 6 HTML files in this folder are the same 6 emails, formatted for
Brevo. They have no images (the Free plan does not embed images) and no
external CSS.

| File | Send | Subject |
|---|---|---|
| `01-day1.html` | right after signup (no delay) | Your 7-point gear check |
| `02-day3.html` | Day 3 | How to read reviews in four minutes |
| `03-day5.html` | Day 5 | The price tag is not the price |
| `04-day8.html` | Day 8 | The one pair I would buy under $100 |
| `05-day11.html` | Day 11 | "Cheap gear always breaks" - is that true? |
| `06-day14.html` | Day 14 | The cost of waiting one more month |

## How to put one in Brevo

1. Brevo > **Campaigns > Templates** (or **Transactional > Templates**) >
   **New template**.
2. Name it `GV 01 - Day 1 checklist` (and so on).
3. In the editor open the **code / HTML** view and paste the whole file.
4. Paste the subject from the table above.
5. Set the sender: from name **Maximo at The Gear Verdict**, from email
   `maximo@YOUR-DOMAIN` (the authenticated domain, not @gmail.com).
6. Reply-to: the same address.
7. Save and activate the template.

## What the template does and does not contain

- Brevo adds its own unsubscribe link and footer to every automation and
  campaign email. Do not add a second unsubscribe link by hand.
- Every link is absolute and points at
  `https://the-gear-verdict-jhmqvg.freebuff.site/...`. If the site gets
  a new domain later, replace that base in all 6 files and in the 2
  buttons.
- No `{{contact.FIRSTNAME}}` merge tag is used, because the signup form
  does not collect a name. Every email starts with "Hi,".
- The text files in `emails/` are for the records and for Brevo's plain
  text field. Use the same words in both.
