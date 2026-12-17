# Mindprint

A creative-thinking quiz: 36 statements map you across four minds (**Inventor**, **Architect**, **Auditor**, **Operator**) and generate a detailed profile for work and life, with a 7-chart dashboard and a shareable PNG card.

Static site with no build step. Open `index.html` or deploy the folder as-is.

*Educational self-reflection tool. Describes preferences, not abilities; not a validated psychometric instrument.*

## Paid report (Stripe), currently OFF

Payments are off by default: the full report is free for everyone. To turn the paywall on later, set `PAYWALL=on` along with the variables below, and update the Terms and Privacy pages.

The free profile runs in the browser. The full report text lives in `api/_premium.js` and is served by Vercel functions only after a verified Stripe payment (or to a signed-in admin).

Environment variables (Vercel → Project → Settings → Environment Variables):

- `STRIPE_SECRET_KEY`: Stripe secret key (`sk_test_…` to test, `sk_live_…` to take real payments). Payments show "Coming soon" until this is set.
- `ADMIN_PASSWORD`: password for `/admin`. The admin portal is currently hidden: `.vercelignore` keeps it out of deploys. Remove those lines to bring it back.
- `PAYWALL`: set to `on` to require payment for the full report.
- `SITE_URL` (optional): e.g. `https://mindprint.com`, used for Stripe return links.

Changing `STRIPE_SECRET_KEY` changes the signing key, which invalidates existing unlock links. Set the live key once and keep it.
