# Grade 10 Placement Kit (static site)
Plain HTML/CSS/JS, no build step, no server, no stored child data.

## Before launch (10 minutes)
1. `config.js`: set `till` (and `reconcileEndpoint`, e.g. a free Formspree form, so you receive each M-Pesa code + phone).
2. Replace `YOUR-DOMAIN.co.ke` in index.html, robots.txt, sitemap.xml:
   `sed -i 's/YOUR-DOMAIN.co.ke/yourdomain.co.ke/g' index.html robots.txt sitemap.xml`
3. Verify the dates against the Ministry circular; edit `ev` in app.js and the FAQ JSON-LD if they change.

## Deploy (Cloudflare Workers static assets, live)
Live at https://grade10help.co.ke/ (and www). Code lives on GitHub:
https://github.com/ssmurfgg04-gif/grade10-kit

Deploy from this repo root after `wrangler login` (already done on the
owner machine, token cached by wrangler itself, never committed):
```
npx wrangler deploy
```
`wrangler.jsonc` serves the repo root as static assets (`.wranglerignore`
keeps `supabase/`, `scripts/`, `node_modules/` out) and binds the custom
domains `grade10help.co.ke` and `www.grade10help.co.ke`. No API token is
stored in GitHub. Site URLs in code already point at the custom domain,
and the Paystack callback already returns to it.

Owner one-off step: in the Paystack dashboard, Settings, Webhooks, paste
`https://cyokuzbfddzymzkqoxxy.supabase.co/functions/v1/paystack-webhook`
as a backup recorder. Delivery does not depend on it, because the verify
step is the primary path (see Payments below).

## Launch and kill rules
Post in parent/teacher WhatsApp groups and on X Dec 12-13. Peak need: Dec 16-22. Stop if fewer than ~20 paid unlocks in 48 hours.

## Guardrails
Keep the not-affiliated notice. Never claim to predict placement. Don't use KEMIS/KNEC/Ministry in the domain.
