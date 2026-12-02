# Muhammad Sabih Ul Hussnain: portfolio

Personal site for Muhammad Sabih Ul Hussnain. It is plain HTML and CSS with one small script. There is no framework and no build step. It makes no requests to other sites.

Live site: https://muhammadsabihulhussnain.github.io/

## Files

- `index.html`: the page. All copy is here.
- `styles.css`: all styles. Light and dark themes follow the system setting.
- `script.js`: makes the "Copy email" buttons work.
- `contact.vcf`: the "Save contact" file. It has name, email and links only.
- `404.html`: the not-found page. It uses root paths, so keep it at the repo root.
- `fonts/`: IBM Plex Sans and IBM Plex Mono, self-hosted as WOFF2.
- `favicon.svg`, `apple-touch-icon.png`, `og.png`: icons and the link-preview image.
- `source/`: templates used to render `og.png` and `apple-touch-icon.png`.

## How to edit

1. Edit `index.html` or `styles.css`.
2. Preview with `python3 -m http.server 8000` and open http://localhost:8000.
3. Change the `?v=` number after `styles.css`, `script.js`, `favicon.svg` and `apple-touch-icon.png` in `index.html` and `404.html`. GitHub Pages caches files for 10 minutes. The new number forces a fresh copy.
4. Commit and push to `main`. GitHub Pages deploys it.

## Link preview image

To change `og.png`, edit `source/og.html`, open it in a browser at 1200 x 630 and take a screenshot. Save it as a new file name (for example `og-2.png`) and update the `og:image` and `twitter:image` URLs in `index.html`. Link previews are cached by LinkedIn, WhatsApp and iMessage, so a new name is the reliable way to refresh them.

## Notes

- The email link appears three times in `index.html` and once in `404.html`. If the address changes, update all of them and `contact.vcf`.
- Line breaks in the mail body are written as `%0D%0A`.
