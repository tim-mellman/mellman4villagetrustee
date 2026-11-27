# Nate Mellman for River Forest Village Trustee

Campaign website. Plain HTML/CSS/JS with no build step. Everything that gets published lives in `site/`;
`netlify.toml` tells Netlify to publish only that folder and sets the security headers.

## Common edits

| To change… | Edit |
| --- | --- |
| Endorsements (leaders and neighbors) | `site/js/site-data.js` (format examples are in the comments) |
| Google Form link for the "Endorse Nate / Request a yard sign" buttons | `site/js/site-data.js` → `forms.support` |
| Page text | `site/index.html` |
| Colors and fonts | top of `site/css/styles.css` |

If the form link is ever left empty, the buttons fall back to a pre-addressed email to the campaign inbox.

The site lives at https://mellman4villagetrustee.com. The `og:image`, `og:url`, and canonical addresses in
`site/index.html` point there (they control the preview when the site is shared on social media), and
`netlify.toml` forwards the old netlify.app address to it.

## Security

`netlify.toml` sends headers that only allow scripts, styles, fonts, and images from this site itself.
That means no inline `<script>` or `style="…"` in the HTML, and no third-party embeds or scripts,
unless the Content-Security-Policy there is updated to allow them.

## Fonts

- **Fraunces** (headings and logo): free under the SIL Open Font License. Fixed at Bold 700, Soft 50, and Wonky on in
  `site/fonts/fraunces/Fraunces-Bold-Soft50.woff2`. The logo (`site/images/logo-*.svg`) is outlined, so it doesn't need the font.
- **Georgia** (body), with **Gelasio** (free, OFL) as a look-alike fallback for devices without Georgia, such as Android.

## Local preview

Open `site/index.html` in a browser, or build a single-file preview you can send to a phone:

```bash
python3 scripts/build_preview.py
```

## Campaign tools

`tools/` holds helpers for the campaign's Google Sheet. It isn't part of the website (Netlify publishes only `site/`).

- `tools/petition-to-contacts.gs`: Apps Script for the Mellman4RF contacts list. When "Messaged on Facebook" is
  checked on the Petition signers tab, it adds that person to Sheet1. Install it once under Extensions > Apps Script
  (instructions are at the top of the file).
- `print/qr-code/`: QR codes for printed materials, linking to https://mellman4villagetrustee.com. Use the SVG files
  for printing (they scale to any size without blurring); the PNGs are 2220px for tools that need an image.
