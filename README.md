# MAP — Movement At Playtime

Version 6. Public website: https://martyyu1.github.io/MAP/

Open index.html with VS Code Live Server or Live Preview. Static HTML, CSS and JavaScript; no build or installation required.

## Features

- 49 YouTube videos, assigned to one primary skill/category each.
- Storybook islands above the classroom activity finder. Drag, zoom, and hover to guide the fox; one click opens skill lessons. Extended paintings and bounded panning prevent blank map margins.
- Classroom filters: group size, space, estimated activity time (5/10/15 minutes), and equipment needed/not needed. Returning Home clears filters.
- Sort by difficulty in either direction, or estimated activity time in either direction.
- Inline YouTube playback, teaching guidance, adaptations, and printable activity handouts. Station materials link to the shared Drive PDF.
- Saved activities with real video thumbnails and red hearts.
- Profile: practiced lessons, class stars, achievements, and category progress.
- Achievements at 1, 5, 10, 20, 30, 40, and 50 stars: First Steps, Spark Scout, Trailblazer, Adventure Captain, Island Ranger, Island Guardian, Superstar Master.
- Demo login/logout, independent class progress, undo practice, and animated star collection.
- Back/exit controls follow actual browsing history and restore library context. Without prior in-site history, Back falls back to Home.
- Responsive layouts, keyboard support, accessible labels, and reduced-motion support.

## Difficulty and effort

Difficulty follows the user-supplied skill order. Across 49 videos: 16 one-star, 16 two-star, 17 three-star lessons; completing all lessons earns 99 stars per class. See difficulty-levels.md.

Effort is independent: qualitative prototype labels consider both movements named in each video, taking the higher level. These are estimates from movement metadata, not measured intensity or a full viewing of every video. See effort-review.csv.

Toss remains Toss. Two-Hand Strike is displayed with its full name. The user confirmed retaining 1-Hand Strike.

## Files

- index.html / styles.css: shell and presentation.
- activities.js / classroom-plans.js: lessons and prototype station-based planning.
- store.js: local data, filters, class progress, totals.
- components.js / movement-art.js: shared controls, branding and scene crops.
- screens/: Home, Library/island, Activity, Teach, Watch, Saved, Profile, account and print screens.
- app.js: routing, history snapshots and events.
- assets/: local artwork and supplied-logo adaptation; provenance notes are included.

## Prototype notes

Login is a demo. Progress and preferences use this browser's map-v06 storage, importing earlier data once without modifying older versions. Real accounts and cross-device sync are not implemented.

Equipment derives from MAP station cards. Session assignments, adaptations, durations, classroom suitability and teaching placeholders remain provisional. The 64MB reference PDF is hosted in Drive rather than bundled for publication.

The supplied logo uses Movement At Playtime. Its original pictograms and route are preserved in assets/map-logo.svg with warm gold and dark ink.

Older local output folders remain unchanged. Git history preserves the previous published v5 release.