# The Gear Verdict - launch campaign (30 days)

Written 2026-12-15. Site: https://the-gear-verdict-jhmqvg.freebuff.site
Email tool: Brevo. Sources are listed at the bottom.

## Access status, check this first

On 2026-12-15 07:45 UTC every Brevo call from here returned HTTP 401
`{"message":"Key not found","code":"unauthorized"}`: account info, lists,
contacts, campaigns, templates, senders, events. Rechecked at 10:40 UTC:
account info, contact lists, senders and sender domains all return 401
"Key not found" again. The Brevo app is connected, but the saved API key is
not valid any more. I could not read the list, the sender, the form settings
or the automation.

To give me access again: in Brevo open **Settings > SMTP & API > API keys**,
create a new key, then reconnect the Brevo app on your side. With a working
key I can read the account, build the templates and the automation, and check
each test signup.

## The goal

Two numbers in 30 days:

1. **3 Amazon sales.** That is the bar for Associates approval (3 sales in
   180 days) and the site can not earn before it.
2. **100 email subscribers** on the list "Gear Verdict Subscribers".

The site has 15 pages, 107 tagged Amazon links, one signup form on every page,
a checklist page, and a 6-email welcome series written in
`emails/welcome-sequence.txt`. It has no traffic, no working welcome email,
no approved Amazon account, and no authenticated sender domain. This campaign
fixes those four things in this order.

## Part A - Fix the email pipe (days 1-3, owner steps in Brevo)

Nothing in the campaign works until a test signup gets the Day-1 email.

### A1. Sender domain: the biggest blocker

Brevo docs: Gmail and Yahoo (since Feb 2024) and Microsoft (since May 2025)
require a sender on your own domain, with DKIM and DMARC. Without that,
Brevo replaces a free sender (for example @gmail.com) with an address at
brevosend.com, and Microsoft marks or rejects mail that has no DMARC. This
fits the missing Day-1 email on your test signup.

1. Get a domain and one mailbox. The zero-cost plan is in
   `docs/domain-plan.md`: a free DigitalPlat subdomain such as
   `thegearverdict.dpdns.org`, free Cloudflare DNS, free Cloudflare Email
   Routing to your Gmail. The freebuff.site address can not be
   authenticated for mail.
2. In Brevo open **Senders > Domains** and start the domain setup: add the
   Brevo code, the DKIM record, and the DMARC record. Brevo gives the exact
   values. For DMARC, Brevo's docs use
   `v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com`.
3. Save the DNS records at the domain provider. Wait until DKIM and DMARC
   show green checks on the Senders page.
4. Use the From name "The Gear Verdict" (or "Maximo at The Gear Verdict") and
   the From email on your domain in the form and in every email.

### A2. Signup form "Gear Verdict Signup": choose the confirmation mode

Brevo docs give three modes for a signup form:

| Mode | What happens after submit | Effect on the campaign |
|---|---|---|
| Double confirmation | No contact is added until the person clicks the link in the confirmation email | The automation does not start until that click |
| Simple confirmation | Contact is added at once, and a confirmation email is sent | Two emails at the start (confirmation + Day 1) |
| No confirmation | Contact is added at once, no email from the form | One email at the start: the Day-1 email |

**Pick: No confirmation.** The site already shows the checklist link on the
green box, and the page copy promises "the checklist arrives as the first
email". Then the automation's Day-1 email is the only first email.

If you want the stronger consent record, use Double confirmation instead and
put the checklist link into the confirmation email template. The cost: the
contact enters the automation only after the click.

Save the form with **Done**. Check on the form's Settings page that the list
is "Gear Verdict Subscribers".

### A3. Welcome automation

Brevo docs: **Automations > Workflows > Create automation**, then the
pre-built **Welcome message** automation (or a custom one with the same
steps).

1. Trigger: **contact added to a list**, list = "Gear Verdict Subscribers".
   Only contacts added AFTER the automation is active enter it.
2. Delete the starting **Time delay** step. The Day-1 email then goes out
   right after the signup.
3. First **Send an email**: subject "Your 7-point gear check", text from
   `emails/welcome-sequence.txt` (Email 1). Sender = your domain identity.
4. Add five more pairs of **Time delay > Send an email** with the other five
   texts: Day 3, Day 5, Day 8, Day 11, Day 14.
5. Click **Activate automation**.

Brevo adds the unsubscribe link to marketing and automation emails itself,
and records it in the list-unsubscribe header (RFC 8058).

### A4. Test the whole pipe

1. Open the live site and sign up with `maxmoneysix@gmail.com`.
2. Expect "Your 7-point gear check" in the inbox within minutes. Check the
   spam folder too.
3. Only when the email arrives: sign up once more with a second address, to
   prove it repeats.
4. Delete the test contacts when they are no longer needed
   (`maxmoneysix+geartest@gmail.com` is still in the list).

### A5. Free plan limits that shape the plan

From the Brevo Free plan FAQ:

- **300 email sends per day.** A campaign to more than 300 contacts reaches
  only 300 on the scheduled day. Send the rest on later days with the
  **Requeue** option.
- Up to 100,000 stored contacts; up to **2,000 unique contacts** can enter
  active automations in total.
- No A/B testing, no popups, no landing pages, no embedded images in
  campaigns (use hosted images), no removal of the "Sent with Brevo" sticker.
- Basic statistics only. One user on the account.

## Part B - The offer and the email machine (texts already written)

- **Lead magnet:** The 7-Point Gear Check (`gear-check.html`), one printable
  page. The signup box gives the link at once, so the visitor does not wait
  for email.
- **Welcome series:** 6 emails in 14 days, written in
  `emails/welcome-sequence.txt` and formatted for Brevo in
  `emails/templates/` (6 HTML files + `README.md` with paste steps).
  Every email teaches one thing and ends with one link to a page with Amazon
  links (Emails 4 and 6 link `headphones-under-100`). Sign-off: Maximo.
- **After the series:** one broadcast campaign every 2 weeks to the whole
  list. Brevo path: **Marketing > Campaigns > Create campaign > Email >
  Regular**. Format: one verdict + one tip, one button to one page, same
  From identity. On the Free plan, skip a broadcast if the list has fewer
  than about 10 contacts; the welcome series is enough.

## Part C - Traffic plan (days 1-30)

The funnel in `docs/funnel.md` starts at short video and pins ("link in bio").
No posts means no visits, no signups, no sales.

Push three pages first, in this order:

1. `headphones-under-100` - one page, 3 products, has product cards. Best
   page to turn a visit into a click.
2. `best-robot-vacuum-for-pet-hair` - most links on the site (niche page 36,
   guide 6).
3. `best-portable-power-station-for-a-refrigerator` - December storms and
   outages; a real moment to be found.

Cadence: **4 posts per week** (2 short videos for TikTok/Reels of 15-25 s, 2
Pinterest pins using the page's `og-image.png` or a product card drawing). One
post = one page. "Link in bio" on video; the pin links the page directly.
Never send a post to the hub: every extra hop loses people.

| Week | Posts | Email | Target (not a promise) |
|---|---|---|---|
| 1 | 2 videos, 2 pins | Pipe fixed, test email in inbox | Day-1 email received |
| 2 | 2 videos, 2 pins | 1st broadcast when the list is big enough | 25 subscribers |
| 3 | 2 videos, 2 pins | - | First sale |
| 4 | 2 videos, 2 pins | 2nd broadcast | 100 subscribers, 3 sales |

Post titles copy the question people search: "Best headphones under $100",
"Best robot vacuum for pet hair", "Best portable power station for a
fridge". One hook in the first 2 seconds: the price band, the single
question the page answers, or one spec number from the page.

Week 1 posts are written and ready to record and post:
`docs/week-1-posts.md` (2 videos, 2 pins, with hook, script, caption and
pin text). You record and post. Later weeks are written after week 1
numbers arrive.

## Part D - Measure and decide (weekly)

Read these once a week:

- **GA4:** page views per page, `product_card_view`,
  `outbound_affiliate_click`, `signup` (source = page slug).
- **Brevo:** delivered, open rate, click rate, unsubscribes, bounces, spam
  complaints. The Free plan shows basic statistics.
- **Amazon Associates:** clicks, ordered items, earnings per tracking ID
  (after the 5 tracking IDs exist and the site is listed).

Health limits from the Brevo docs:

| Metric | Limit | Action if over |
|---|---|---|
| Hard bounce rate | under 2% | Check the list quality; remove bad addresses |
| Unsubscribe rate | under 1% | Send less often; check the topic mix |
| Spam complaint rate | under 0.2% (Gmail/Yahoo/Microsoft require under 0.3%) | Stop broadcasts; fix content and sender; remove unengaged contacts |

Brevo also says: blocklist contacts who did not open the last three
campaigns, instead of sending to everyone forever.

Decision rules:

- A post gets under 500 views in 48 hours: change the hook, keep the page.
- A page gets visits but almost no `outbound_affiliate_click`: fix the first
  product card and its button.
- Email open rate under 25%: change the subject line. No A/B test on the
  Free plan, so change one thing per campaign.
- Unsubscribe rate over 1%: drop broadcasts to every 4 weeks.
- No sale after 60 days: review the picks and the prices; Email 6 already
  asks for replies by email.

## Part E - Who does what

Owner (dashboard, DNS, Associates login needed):

1. Reconnect Brevo with a new API key (Settings > SMTP & API > API keys).
2. Domain, mailbox, and Brevo domain authentication (A1, full steps in
   `docs/domain-plan.md`).
3. Form mode = No confirmation, automation active (A2, A3).
4. Sign up once on the live site and confirm the Day-1 email arrives (A4).
5. Associates Central > Manage Your Websites: add
   `https://the-gear-verdict-jhmqvg.freebuff.site`. Then create the five
   tracking IDs from `docs/funnel.md`.
6. Record and post the 4 items per week.

Me (once the Brevo key works):

1. Build the 6 email templates in Brevo from `emails/templates/*.html`.
2. Build the automation steps and one draft broadcast campaign.
3. Check the next test signup in Brevo: contact in the list, entered the
   automation, event `delivered`.
4. Paste the tracking IDs into `PAGE_TAGS`, deploy, and check every link.
5. Weekly: read GA4 and Brevo numbers; write scripts, captions and broadcasts.

## Sources (Brevo Help Center, read 2026-12-15)

- Welcome automation: https://help.brevo.com/hc/en-us/articles/15476926804370-New-automation-editor-BETA-Set-up-a-welcome-email-automation
- Deliverability best practices: https://help.brevo.com/hc/en-us/articles/360020418259-Email-deliverability-checklist
- Gmail/Yahoo/Microsoft sender requirements: https://help.brevo.com/hc/en-us/articles/14925263522578-Comply-with-Gmail-Yahoo-and-Microsoft-s-requirements-for-email-senders
- Signup form and confirmation modes: https://help.brevo.com/hc/en-us/articles/208771869-Create-a-sign-up-form
- Free plan limits: https://help.brevo.com/hc/en-us/articles/208580669-FAQs-What-are-the-limits-of-the-Free-plan
