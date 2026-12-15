# Danish net salary calculator

Static English/Danish monthly cash-salary estimate for tax year 2026. Uses the visitor's current tax-card withholding rate and monthly allowance. This does not calculate the annual tax card or municipal/church tax bands. No tracking, uploads or paid services.

## Run
Node 20+. `npm run check` runs unit tests then writes `dist/`. Set `SITE_URL` to the actual HTTPS origin before building. Publish `dist/` to Cloudflare Pages as static assets, with no Functions. CI runs tests and builds on a standard GitHub-hosted `ubuntu-24.04` runner. It does not deploy.

## Grounding
- https://skat.dk/borger/am-bidrag
- https://skat.dk/erhverv/ansatte-og-loen/indberet-loen-eindkomst/skat-af-ansattes-loen
- https://skat.dk/borger/hovedkort-bikort-og-frikort
- https://skat.dk/borger/forskudsopgoerelse/regn-ud-hvad-du-faar-udbetalt

Official live comparator checked 11 October 2026: synthetic salary 30000, rate 38%, monthly deduction 5000, hovedkort. Skat returned net 19012, AM 2400, A-skat 8588, matching our test. This is an interactive comparator, not an officially published worked example. Youth, pension/ATP, invalid input and bikort cases also have tests. Payroll rounding can differ.

## Ads and contact
No advertising code or placeholder (the empty ad space was removed 4 November 2026). A real consent manager and an updated legal notice must precede any optional third-party script. No program enrollment or revenue promise. No public operator contact identity was supplied; do not invent one or publish a private email.

## Deploy

The Cloudflare Pages project `danish-net-salary` is a **Direct Upload** project: pushing to GitHub does **not** deploy. After `npm run check`, deploy with:

```
CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... npx wrangler pages deploy dist --project-name danish-net-salary --branch main
```

Use the Cloudflare API token and account ID already used for the original deploy. Do not switch the project to Git integration without a separate decision.
