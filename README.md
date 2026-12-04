# Barbatos OS — Tekkadan Command

A lightweight, static-hosted Web OS concept inspired by *Mobile Suit Gundam: Iron-Blooded Orphans* and Barbatos Lupus Rex.

## Files
- `index.html` — desktop structure and startup screen
- `style.css` — Tekkadan red/black visual theme and responsive layout
- `script.js` — windows, apps, local file tools, settings, clock, and update polling

## Run locally
Open `index.html` in a modern browser. Some browser features (especially PDF rendering and local file handling) depend on browser and school-device policies.

## Publish with GitHub Pages
1. Create a GitHub repository.
2. Upload all three files to the repository root.
3. In repository Settings → Pages, publish from your chosen branch and root folder.
4. Open the published Pages URL.

## Notes and limitations
- No backend, database, secret keys, or permissions bypasses are used.
- Local files are accessed only after the user selects or drops them.
- Browser security restrictions may prevent folder access or PDF preview on some managed Chromebooks.
- Game Center stores user-added HTTPS/HTTP links in local browser storage and opens them in a new tab.
- The 45-second version checker compares the deployed HTML build stamp. It defers automatic reload if an editor contains unsaved text.
- When deploying an update, change the `build` meta value in `index.html` and the `?v=` values on the CSS and JS references.
- The Barbatos figure is a CSS-built stylized placeholder, not official artwork. Replace it with artwork you have permission to use if desired.
- For offline use, remove the Google Fonts import from `style.css`; system fonts will be used as fallbacks.
