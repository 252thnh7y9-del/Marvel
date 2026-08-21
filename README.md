# MCU Watchlist

A comic-book-styled checklist of every Marvel Cinematic Universe movie, in
release order and grouped by phase (and saga).

- Tick a movie to mark it watched — progress is saved to `localStorage`, so it
  survives reloads and browser restarts.
- Each entry shows title, release year, IMDb audience rating, and a link to its
  IMDb page.
- Overall and per-phase progress counters, plus All / Watched / Unwatched filters.
- Works offline once loaded; no build step, no dependencies, no server.

## Live site

<https://252thnh7y9-del.github.io/Marvel/>

Deployed by `.github/workflows/pages.yml` on every push to the default branch.
The workflow publishes the repo root (minus `.git`, `.github`, and this README),
so adding a page or asset needs no workflow change.

**One-time setup:** in the repo's Settings -> Pages, set **Source** to
**GitHub Actions**. A workflow's `GITHUB_TOKEN` cannot create the Pages site on
its own, so the first deploy fails until this is switched on. Re-run the
workflow afterwards and the site goes live.

## Running it

Open `index.html` in a browser. That's it.

For a local server (handy if your browser restricts `file://` storage):

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page shell: masthead, scoreboard, filters, footer |
| `styles.css` | Comic-book styling — halftone, Kirby primaries, hard outlines |
| `data.js` | The movie list, grouped by saga and phase |
| `app.js` | Rendering, filtering, and `localStorage` persistence |

## Updating the list

Add or edit entries in `data.js`. Each movie takes:

```js
{ title: "Movie Title", year: 2026, rating: 7.4, imdb: "tt1234567" }
```

Use `rating: null` and `search: "Movie Title"` for unreleased films — those
render as "Not yet rated" and link to an IMDb search instead of a title page.

IMDb ratings are a point-in-time snapshot and drift over time; the IMDb links
are always the live number.

## Notes

Fan-made. Marvel, MCU, and all film titles are trademarks of their respective
owners. Not affiliated with Marvel Studios or IMDb.
