# Notes for Claude

Campaign site for Nate Mellman, River Forest Village Trustee (election April 6, 2027).
Plain HTML/CSS/JS, no build step; published files live in `site/`. Content edits come from Tim (and Nate) as marked-up PDFs of the outline.

## Design rules Tim set
- Blue #2E5C70, brick red #B5432F accent. Fraunces (Bold 700, Soft 50, Wonky on) for headings/logo; Georgia (Gelasio fallback) for body.
- Avoid AI-site "tells": no purple gradients, no colored vertical rules/side bars for emphasis, no small all-caps "eyebrow" labels above headings.
- Mobile-first; must be easy to read and navigate on a phone.
- Tim's process: ask clarifying questions before starting larger changes.

## After launch: remind Tim, unprompted
Done before launch: `netlify.toml` publishes only `site/` and sets security headers (strict CSP, so no inline
scripts/styles or third-party embeds without updating it); placeholder endorsements replaced with commented format examples.

Live at https://mellman4villagetrustee.com (custom domain connected; www and netlify.app forward to it).
Post-launch security checks passed on the custom domain (headers sent, private files 404, no secrets shipped).

## Repository
This repo (tim-mellman/mellman4villagetrustee) is PUBLIC and is what Netlify deploys from (production branch `main`;
publish dir `site`; deploy previews are private to the Netlify team). It replaced the private repo
tim-mellman/mellman-village-trustee, which is archived. History was copied over with two commits' author email changed
from Tim's personal address to his GitHub noreply address, so the old repo's commits have different hashes:
never push, merge, or cherry-pick from an old clone of mellman-village-trustee, or the personal email comes back.
Because the repo is public: never commit anything private (contact lists, petition data, spreadsheet links, phone
numbers or home addresses beyond what the site already shows, credentials). Commit as
112341948+tim-mellman@users.noreply.github.com, never a personal address.

If the domain or hosting ever changes, remind Tim of these and offer to do them:
1. Re-check the live site: fetch the deployed JS/HTML and search for `sk-`, `key`, `secret`, `token`; confirm `/.env`,
   `/README.md`, `/CLAUDE.md` and `/netlify.toml` all 404; confirm the security headers are actually being sent.
2. Update `og:image`/`og:url`/canonical in `site/index.html` and the redirect in `netlify.toml`; make sure HTTPS is on.
3. The repo is public: before committing, check that nothing private is included (see "Repository" above).
4. Netlify free plan: don't add a payment card / upgrade unless intended, so there's no surprise bill.

## Netlify credits (free plan)
300 credits/month (cycle resets on the 24th); each successful production deploy (every merge to `main` that changes
`site/` or `netlify.toml`) costs 15, so about 20 deploys a month. Previews are free. At 300 the site is PAUSED until
the reset, so: batch content updates (collect several rounds of endorsements on one PR; Tim merges once or twice a
week), and tell Tim when a merge would be the Nth this cycle if it's getting close. `netlify.toml`'s `ignore` rule
skips deploys when nothing in `site/` or `netlify.toml` changed. Tim may upgrade (~$9/mo Personal plan) if needed.

## Endorsement count sentence
`site/js/main.js` shows "Supported by over N neighbors, including M elected officials and community leaders." in the
hero automatically once leaders + neighbors > 90, with N rounded down to the nearest 10 (91-100 "over 90", 101-110
"over 100", ...). Tim lowered it from 100 to 90 when yard signs went up. No manual edit needed.

## Visitor counts (GoatCounter)
Free, cookieless page-view counter; Tim's dashboard is https://mellman4villagetrustee.goatcounter.com (his account).
`site/js/count.js` is a copy of GoatCounter's count.js (ISC license), served from our own site so the CSP's
script-src stays 'self'. `main.js` loads it only on mellman4villagetrustee.com (not previews/local) and tags the
"Endorse Nate / Request a yard sign" buttons as the `endorse-button` click event. The CSP allows
mellman4villagetrustee.goatcounter.com in connect-src and img-src only. If the GoatCounter code ever changes, update
it in both `main.js` and `netlify.toml`. No API key involved: the code is a public address, not a secret.
Tim can stop counting his own visits by opening https://mellman4villagetrustee.com/#toggle-goatcounter once per browser.

## Rule for this and any future project
If anything ever needs an API key (email signup, donations, AI features, etc.): the key must never reach the browser
(no `VITE_`/`NEXT_PUBLIC_`-style frontend env vars, nothing in shipped JS), it lives server-side or in the host's secret
settings, and it gets a hard spending cap. Point this out to Tim before building it. This came from a post Tim read about
a vibe-coded app that leaked its Stripe and OpenAI keys.
