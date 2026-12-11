# Grade 10 Placement Kit (static site)
Plain HTML/CSS/JS, no build step, no server, no stored child data.

## Before launch (10 minutes)
1. `config.js`: set `till` (and `reconcileEndpoint`, e.g. a free Formspree form, so you receive each M-Pesa code + phone).
2. Replace `YOUR-DOMAIN.co.ke` in index.html, robots.txt, sitemap.xml:
   `sed -i 's/YOUR-DOMAIN.co.ke/yourdomain.co.ke/g' index.html robots.txt sitemap.xml`
3. Verify the dates against the Ministry circular; edit `ev` in app.js and the FAQ JSON-LD if they change.

## Deploy
Cloudflare Pages, Netlify or GitHub Pages: connect the repo, no build command, publish directory `/`.
```
git init && git add . && git commit -m "Grade 10 kit" && git branch -M main
git remote add origin git@github.com:YOU/grade10-kit.git && git push -u origin main
```
Then submit sitemap.xml in Google Search Console.

## Validation mode: read this
Unlock is honor-system (code format is checked, not verified; the kit is hidden in the browser, not secured). That is fine for a 48-hour demand test: match the codes you receive to your M-Pesa statement. Once demand is proven, replace with an M-Pesa STK push via an aggregator plus a server-side check before serving the kit.

## Launch and kill rules
Post in parent/teacher WhatsApp groups and on X Dec 12-13. Peak need: Dec 16-22. Stop if fewer than ~20 paid unlocks in 48 hours.

## Guardrails
Keep the not-affiliated notice. Never claim to predict placement. Don't use KEMIS/KNEC/Ministry in the domain.
