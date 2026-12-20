# Fake Fun

Make a running story image without the run. Draw a route (or drop in a heart), pick a distance and pace, and save a 1080×1920 PNG.

It's a joke generator. It isn't connected to Strava and only makes images, not activity files.

## Run it

Needs Node 22.22 or newer.

```sh
npm install
npm run dev      # local development
npm test         # unit tests
npm run lint
npm run build    # production files in dist/
```

## Where things are

| Path | What it does |
| --- | --- |
| `src/pages` | Home, editor (`/faker`), terms |
| `src/controllers/activityController.js` | Reads and formats distance, pace and time |
| `src/services/mapService.js` | Distances, preset shapes, street routing |
| `src/services/exportService.js` | Draws the story (preview and saved file use the same code) |
| `src/hooks` | Route state: add, undo, snap to streets |

## Privacy and security

- Photos and images never leave the browser.
- Two outside hosts are used: `tile.openstreetmap.org` for the map, and `routing.openstreetmap.de` when "Follow streets" is on. Both are free community services with fair-use limits, so use a paid provider if the site gets busy.
- The production build adds a Content Security Policy that blocks every other host. To add one, edit `CSP` in `vite.config.js`.

## Deploying

Serve `dist/` from any static host, and:

- send unknown paths to `index.html`, or refreshing `/faker` returns a 404
- set the header `Content-Security-Policy: frame-ancestors 'none'`, which can't be set from HTML, to stop other sites embedding the page
