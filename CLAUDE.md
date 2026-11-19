# Notes for Claude

Campaign site for Nate Mellman, River Forest Village Trustee (election April 6, 2027).
Plain HTML/CSS/JS, no build step. Content edits come from Tim (and Nate) as marked-up PDFs of the outline.

## Design rules Tim set
- Blue #2E5C70, brick red #B5432F accent. Fraunces (Bold 700, Soft 50, Wonky on) for headings/logo; Georgia (Gelasio fallback) for body.
- Avoid AI-site "tells": no purple gradients, no colored vertical rules/side bars for emphasis, no small all-caps "eyebrow" labels above headings.
- Mobile-first; must be easy to read and navigate on a phone.
- Tim's process: ask clarifying questions before starting larger changes.

## Before and after launch: remind Tim, unprompted
When the site is about to go live or has just been published, remind Tim to run through this, and offer to do it:
1. Re-check the published site for secrets: search the deployed files for `sk-`, `key`, `secret`, `token`; request `/.env` on the live domain and confirm it 404s.
2. Add `netlify.toml` so only the website files are published (not README, scripts/, CLAUDE.md, .gitignore), with security headers (Content-Security-Policy, X-Frame-Options/frame-ancestors, Referrer-Policy, X-Content-Type-Options).
3. Delete the placeholder endorsements in `js/site-data.js`.
4. Keep the GitHub repo private; Netlify works with private repos.
5. Netlify free plan: don't add a payment card / upgrade unless intended, so there's no surprise bill.

## Rule for this and any future project
If anything ever needs an API key (email signup, donations, AI features, etc.): the key must never reach the browser
(no `VITE_`/`NEXT_PUBLIC_`-style frontend env vars, nothing in shipped JS), it lives server-side or in the host's secret
settings, and it gets a hard spending cap. Point this out to Tim before building it. This came from a post Tim read about
a vibe-coded app that leaked its Stripe and OpenAI keys.
