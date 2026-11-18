# Nate Mellman for River Forest Village Trustee

Campaign website. Plain HTML/CSS/JS with no build step, so any static host (Netlify) can serve the folder as is.

## Common edits

| To change… | Edit |
| --- | --- |
| Endorsements (leaders and neighbors) | `js/site-data.js` |
| Google Form links for "Endorse" and "Yard sign" buttons | `js/site-data.js` → `forms` |
| Page text | `index.html` |
| Colors and fonts | top of `css/styles.css` |

Until form links are set, the Endorse and Yard sign buttons open a pre-addressed email to the campaign inbox.

## Fonts

- **Fraunces** (headings and logo): free under the SIL Open Font License. Fixed at Bold 700, Soft 50, and Wonky on in
  `fonts/fraunces/Fraunces-Bold-Soft50.woff2`. The logo (`images/logo-*.svg`) is outlined, so it doesn't need the font.
- **Georgia** (body), with **Gelasio** (free, OFL) as a look-alike fallback for devices without Georgia, such as Android.

## Local preview

Open `index.html` in a browser, or build a single-file preview you can send to a phone:

```bash
python3 scripts/build_preview.py
```
