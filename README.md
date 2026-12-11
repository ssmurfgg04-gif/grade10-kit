# Grade 10 Placement Kit (static site)
Plain HTML/CSS/JS, no build step, no server, no stored child data.

## Before launch (10 minutes)
1. `config.js`: set `till` (and `reconcileEndpoint`, e.g. a free Formspree form, so you receive each M-Pesa code + phone).
2. Replace `YOUR-DOMAIN.co.ke` in index.html, robots.txt, sitemap.xml:
   `sed -i 's/YOUR-DOMAIN.co.ke/yourdomain.co.ke/g' index.html robots.txt sitemap.xml`
3. Verify the dates against the Ministry circular; edit `ev` in app.js and the FAQ JSON-LD if they change.

## Deploy (Cloudflare Pages via GitHub, no API tokens)
Code lives on GitHub: https://github.com/ssmurfgg04-gif/grade10-kit
Production hosting is Cloudflare Pages connected to that repo. Cloudflare
builds and deploys on every push. No API token is stored anywhere.

Owner setup (about 3 minutes, Cloudflare dashboard, Jackblessed account):
1. Workers and Pages, Create, Pages tab, Connect to Git.
2. Authorize GitHub and select `ssmurfgg04-gif/grade10-kit`.
3. Project name: `grade10help` (gives grade10help.pages.dev).
4. Build command: `npm run build`. Build output directory: `dist`.
   The build script copies the static files into `dist/`.
5. Production branch: `main`. Deploy.

Then attach the custom domain in the project: Custom domains, add
`grade10help.co.ke`. The zone already sits in the same Cloudflare account,
so DNS is handled automatically. Site URLs in code already point at
`https://grade10help.co.ke/` (canonical, Open Graph, sitemap, robots),
and the Paystack callback already returns to that domain.

## Payments (live)
Payments run through Paystack with Supabase Edge Functions in the
`grade10-kit` Supabase project. Flow: buyer taps Pay, the site calls
`paystack-init`, Paystack hosts the checkout, the buyer returns with the
reference, the site calls `paystack-verify` so Paystack itself confirms
the payment, then the kit unlocks on the page. No manual code matching.

Owner one-off step: in the Paystack dashboard, Settings, Webhooks, paste
`https://cyokuzbfddzymzkqoxxy.supabase.co/functions/v1/paystack-webhook`
as a backup recorder. Delivery does not depend on it, because the verify
step above is the primary path.

Manual recovery if anything is missed: the key is deterministic from
reference plus email. Mint with the make-key script from the helb-tefa-checker-ke repo,
insert into `license_orders`, and the buyer retrieves it. Keys
are honoured-system by design and shareable.

## Launch and kill rules
Post in parent/teacher WhatsApp groups and on X Dec 12-13. Peak need: Dec 16-22. Stop if fewer than ~20 paid unlocks in 48 hours.

## Guardrails
Keep the not-affiliated notice. Never claim to predict placement. Don't use KEMIS/KNEC/Ministry in the domain.
