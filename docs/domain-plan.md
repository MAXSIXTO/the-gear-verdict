# Custom domain plan - total cost $0

Written 2026-12-15. The goal: a domain you control that Brevo can
authenticate (Brevo code + DKIM + DMARC), so Gmail, Yahoo and Microsoft
accept the emails. Every step below costs $0. No credit card.

## The honest limit

There is no free `.com` any more. Freenom stopped free domains in 2023 and
now sells them (from about 8 EUR a year). So a $0 plan uses a **free
subdomain** of a public suffix, for example `thegearverdict.dpdns.org`.
You do not own the suffix, but you control the DNS records. Brevo accepts
a root domain or a subdomain; its rule is that you control the domain.

Risk to know: a free subdomain looks less trusted than a `.com`, and the
free provider can change its rules. The paid fallback is Cloudflare
Registrar at cost (about $11 a year for a .com, $8-12 for a .dev/.app).
That is not in this plan.

## The stack (all free)

| Layer | Service | Cost | What it gives you |
|---|---|---|---|
| Name | DigitalPlat FreeDomain | $0 | One domain per account: `.dpdns.org`, `.us.kg`, `.qzz.io`, `.xx.kg`, `.qd.je` |
| DNS | Cloudflare (free plan) or deSEC | $0 | Full record editor: TXT, CNAME, MX |
| Sending | Brevo Free | $0 | 300 emails a day, domain authentication |
| Inbox | Cloudflare Email Routing | $0 | Free forwarding from `maximo@your-domain` to your Gmail |
| Inbox, option B | Zoho Mail Free | $0 | 5 real mailboxes, web and mobile only, no IMAP |

Names to use:
- Domain: `thegearverdict.dpdns.org` (or `thegearverdict.us.kg`)
- From email: `maximo@thegearverdict.dpdns.org`
- From name: `Maximo at The Gear Verdict`
- Reply-to: the same address

## Step 1 - Get the free domain (owner, 10 minutes)

1. Go to the DigitalPlat FreeDomain dashboard
   (`https://domain.digitalplat.org/`) and register one account.
2. Pick the name `thegearverdict` and one suffix, for example `dpdns.org`.
   One free domain per account.
3. The dashboard asks for nameservers (NS). Do not type DNS records there:
   DigitalPlat only delegates the domain to a DNS provider.

Backup if DigitalPlat says no: **EU.org** (`https://nic.eu.org/register.html`)
gives `thegearverdict.eu.org` free with full DNS control. No renewal fee,
but a human reviews it and the wait can be weeks or months. Send the form
first, then try DigitalPlat in parallel.

## Step 2 - Free DNS hosting (owner, 10 minutes)

1. Create a free Cloudflare account and choose **Add a site**, type
   `thegearverdict.dpdns.org`.
2. If Cloudflare refuses a subdomain as a site, use **deSEC**
   (`https://desec.io/`) or **Hurricane Electric** (`https://dns.he.net/`)
   instead. Both are free and give the same record editor.
3. Cloudflare gives you two nameserver names. Copy them.
4. Paste those two nameservers into the DigitalPlat dashboard (or the
   EU.org form) and save.
5. Wait until DNS shows active. It can take minutes, or up to a day.

## Step 3 - Inbox: receive mail at the domain (owner, 10 minutes)

Cloudflare, if Cloudflare is your DNS:

1. Open the domain > **Email** > **Email Routing** > **Get started**.
2. Add a destination address: `maxmoneysix@gmail.com`. Click the link in
   the verification email.
3. Add a custom address: `maximo@thegearverdict.dpdns.org` -> forward to
   `maxmoneysix@gmail.com`.
4. Cloudflare adds the MX records itself. Accept them.

Result: mail sent TO `maximo@thegearverdict.dpdns.org` lands in your Gmail.
You can reply from Gmail, but your reply goes out from your Gmail address
unless you use Brevo. Cloudflare Email Routing is inbound only.

If you want a real inbox on the domain: **Zoho Mail Free** (1 domain,
5 users, 5 GB each, web and mobile only, available in select regions).
It needs the same DNS control. It is optional. Brevo sends all campaign
mail either way, and the reply-to can be the Cloudflare-forwarded address.

## Step 4 - Authenticate the domain in Brevo (owner, 15 minutes)

1. First: create a new API key in Brevo (Settings > SMTP & API > API keys)
   and reconnect the Brevo app. The current key is dead: every call on
   2026-12-15 07:45 and 10:40 UTC returned HTTP 401 "Key not found".
2. In Brevo open **Senders > Domains** and start setup for
   `thegearverdict.dpdns.org`. Brevo shows the exact record values.
   Brevo needs three records:

| Record | Type | Host | Value |
|---|---|---|---|
| Brevo code | TXT | root (`@` or the domain itself) | the code Brevo shows |
| DKIM | TXT or 2 CNAME | `mail._domainkey` (or `brevo1._domainkey` + `brevo2._domainkey`) | the value Brevo shows |
| DMARC | TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com` |

SPF and MX are not part of Brevo's authentication. Do not edit the MX
records Cloudflare Email Routing added.
3. Add the three records in Cloudflare (DNS > Records > Add record).
   Type the values exactly as Brevo shows them, quotes included, for TXT.
4. Wait until Brevo shows green checks for the domain (minutes to a few
   hours).
5. Add the sender `maximo@thegearverdict.dpdns.org`.
6. If Brevo offers the optional branded subdomain / SPF alignment record
   (a CNAME on `mail.yourdomain`), add it too. It helps Gmail align SPF.
7. Test: in Brevo, send a test email to `maxmoneysix@gmail.com`. Then sign
   up on the live site with `maxmoneysix@gmail.com` and check the Day-1
   email arrives (inbox, not spam).

## Step 5 - What changes on the site (my work, after steps 1-4)

Not yet done, and not needed for the first test email. The site works at
`https://the-gear-verdict-jhmqvg.freebuff.site` today. When the domain
answers, a switch touches:
- `canonical`, `og:url` and `og:image` in all 15 pages (one URL each),
- `sitemap.xml`, `robots.txt`,
- the base URL in `emails/templates/*.html` and `emails/*.txt`,
- the site origin in Amazon Associates Manage Your Websites (owner step),
- the worker route / custom domain in the Freebuff site settings (owner
  step, if the site host asks for one).

Do those in one pass, with a redirect list for old paths. Until then, keep
the current URL in every post and email.

## Cost summary

| Item | Cost |
|---|---|
| Domain (DigitalPlat or EU.org) | $0 |
| DNS (Cloudflare / deSEC) | $0 |
| Inbox (Cloudflare Email Routing, forward to Gmail) | $0 |
| Sender (Brevo Free, 300 emails/day) | $0 |
| **Total** | **$0** |

## What I checked and what I did not

Checked (web research, 2026-12-15): Freenom is paid now; DigitalPlat
FreeDomain is free with 1 domain per account and NS delegation only;
EU.org is free with full DNS but slow review; Cloudflare Registrar is at
cost, not free; Cloudflare Email Routing is free inbound only; Zoho Mail
Free is 5 users, web and mobile only; Brevo needs the Brevo code, DKIM and
DMARC records and accepts a subdomain you control.

Not checked: I did not log in to DigitalPlat, Cloudflare, Zoho or Brevo
during this research. I could not test whether Brevo's dashboard accepts
the `.dpdns.org` suffix: the API key is dead (401). Do step 1 and step 4
first; if Brevo refuses the suffix, switch to EU.org (`.eu.org`) and keep
the same DNS records.
