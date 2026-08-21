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
{ title: "Title", year: 2026, rating: 7.4, imdb: "tt1234567", type: "film" }
```

`type` is one of `film`, `series`, `animated`, `special`, `short`.

Use `rating: null` with `upcoming: true` for unreleased titles — they render as
"Not yet released". A released title with `rating: null` simply shows no rating
chip. Use `search: "Title"` instead of `imdb` when there is no confirmed title
id; it links to an IMDb search.

Where two entries share one IMDb id — two seasons of the same show — give each a
distinct `key`, since that is what the saved-progress state is keyed on.

IMDb ratings are a point-in-time snapshot and drift over time; the IMDb links
are always the live number.

## Notes

Fan-made. Marvel, MCU, and all film titles are trademarks of their respective
owners. Not affiliated with Marvel Studios or IMDb.
