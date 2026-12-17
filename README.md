# getwideeye.com

Marketing site for **WideEye**, a fast native macOS image viewer for ultrawide displays. The app source repository is private (Mac App Store distribution); this repository is the public website.

Plain static site served via GitHub Pages with the custom domain `getwideeye.com`. Zero external font CDNs, zero cookies, and zero tracking scripts.

## Files

- `index.html`: landing page with live interactive multi-pane viewer stage
- `shortcuts.html`: full interactive keyboard shortcut reference
- `privacy.html`: privacy policy (required for App Store submission)
- `support.html`: support and bug report guide
- `credits.html`: Unsplash photo attributions for App Store marketing materials
- `404.html`: not-found fallback page
- `styles.css`: unified stylesheet shared across all pages
- `site.js`: interactive viewer stage, header scroll observer, and shortcut responder
- `img/`: locally bundled WebP/JPEG landscape samples and thumbnails for the web stage
- `icon.png`: 1024x1024 app icon mirror
- `icon-96.png`: 96x96 header/footer icon
- `og.html` / `og-image.png`: 1200x630 Open Graph social preview card
- `CNAME`: custom domain for GitHub Pages

## Local preview

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Pushing to `main` deploys via GitHub Pages (`main` / `/ (root)`). The `CNAME` file pins `getwideeye.com`.
