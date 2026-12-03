# MAP — Movement At Playtime

Version 6. Public website: https://martyyu1.github.io/MAP/

Open index.html with VS Code Live Server or Live Preview. Static HTML, CSS and JavaScript; no build or installation required.

## Features

- 49 paired YouTube videos plus 15 single-skill videos with local playback and real posters. Kick and Slide use the Spring 2025 replacements. Intro/outro/jingle clips are excluded.
- Skill filters include both movements in paired titles; each video keeps one practice record and star award. The unfiltered grid lists each video once.
- Storybook islands above the classroom activity finder. Drag, zoom, and hover to guide the fox; one click opens skill lessons. Extended paintings and bounded panning prevent blank map margins.
- Island destinations show skill names only. Skill scenes start with the single-skill video (5 min) and 2–3 authentic station setup photos; click a photo to view the complete PDF card. Matching paired training videos follow in a separate section. Only within a selected skill's island detail page, its single-skill instruction stays visible regardless of classroom filters or search. Category overviews, Grid lists, and All activities retain normal filtering.
- Classroom filters: group size, space, estimated activity time (5/10/15 minutes), and equipment needed/not needed. Returning Home clears filters.
- Sort by difficulty in either direction, or actual video length in either direction.
- Inline playback, teaching guidance, adaptations, and printable activity handouts. Video-page and station-preview PDF links open the complete 48-page assets/map-stations.pdf at the specified original page using #page=N, retaining the PDF viewer's previous/next controls. Include this complete PDF in publication. Redundant skill badges above video titles are removed.
- Saved activities with real video thumbnails and red hearts.
- Profile: practiced lessons, class stars, achievements, and category progress.
- Achievements at 1, 5, 10, 20, 50, 100, and all available stars: First Steps, Spark Scout, Trailblazer, Adventure Captain, Island Ranger, Island Guardian, Superstar Master. The final tier requires every lesson practiced; its star target updates with the library (currently 130).
- Demo login/logout, independent class progress, undo practice, and animated star collection.
- Back/exit controls follow actual browsing history and restore library context. Without prior in-site history, Back falls back to Home.
- Responsive layouts, keyboard support, accessible labels, and reduced-motion support.

## Difficulty and effort

Single-skill difficulty follows the user-supplied skill order. Combination difficulty is the average of both skill ratings, rounded up. Existing progress is preserved and totals update automatically. Across all 64 lessons: 14 one-star, 34 two-star, 16 three-star lessons; completing all lessons earns 130 stars per class. See difficulty-levels.md.

Effort labels have been removed from cards, activity pages, Saved and printed handouts. Historical effort metadata is retained internally in activities.js and effort-review.csv. Materials are displayed as a plain list without checkboxes. Dribble uses an orange basketball in the map and detail artwork; original art files are preserved. These changes are local and awaiting publication.

Toss remains Toss. Two-Hand Strike is displayed with its full name. The user confirmed retaining 1-Hand Strike.

## Files

- index.html / styles.css: shell and presentation.
- activities.js / classroom-plans.js: lessons and prototype station-based planning.
- single-skill-videos.js / skill-video-sources.md: new video metadata and source provenance.
- station-gallery.js / assets/stations/: source-matched station photographs and full PDF card previews.
- store.js: local data, filters, class progress, totals.
- components.js / movement-art.js: shared controls, branding and scene crops.
- screens/: Home, Library/island, Activity, Teach, Watch, Saved, Profile, account and print screens.
- app.js: routing, history snapshots and events.
- assets/: local artwork and supplied-logo adaptation; provenance notes are included.

## Prototype notes

Login is a demo. Progress and preferences use this browser's map-v06 storage, importing earlier data once without modifying older versions. Real accounts and cross-device sync are not implemented.

Equipment derives from MAP station cards. Session assignments, adaptations, durations, classroom suitability and teaching placeholders remain provisional. The complete 64MB reference PDF must be bundled for publication so page targeting and browsing do not depend on Drive login or its preview behavior.

The supplied logo uses Movement At Playtime. Its original pictograms and route are preserved in assets/map-logo.svg with warm gold and dark ink.

Older local output folders remain unchanged. Git history preserves the previous published v5 release.
