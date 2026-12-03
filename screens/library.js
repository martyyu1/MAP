// Library state belongs to the current visit. Classroom filters persist separately.
let libraryState = { category: "", skills: {}, search: "", sort: "easiest", view: "grid", about: false };
function renderLibrary(params, restoredState) {
  disposeIslandMap();
  libraryState = {
    category: CATEGORIES[params.get("category")] ? params.get("category") : "",
    skills: {}, search: "", sort: "easiest", view: params.has("category") ? "island" : "grid", about: params.get("about") === "1"
  };
  if (CATEGORIES[libraryState.category]?.skills.includes(params.get("skill"))) {
    libraryState.skills[libraryState.category] = params.get("skill");
  }
  if (restoredState) libraryState = JSON.parse(JSON.stringify(restoredState));
  document.querySelector("#main").innerHTML = `<div class="page library-page"><div class="page-heading"><div><a class="back-link" data-back href="#/">← Back</a><h1>Movement Library</h1></div><label class="search-field"><span class="sr-only">Search movements</span><input id="movement-search" type="search" placeholder="Search movements" autocomplete="off"></label></div>
    <div class="library-layout"><aside class="filter-sidebar"><button class="filter-disclosure button secondary" id="mobile-filters" aria-expanded="false" aria-controls="library-filters">${icon("filter")} Filters</button><div id="library-filters"><h2>Filters</h2><fieldset class="category-filter"><legend>Category</legend>${["", ...Object.keys(CATEGORIES)].map(category => `<label class="${category ? categoryClass(category) : ""}"><input type="radio" name="category" value="${category}" ${libraryState.category === category ? "checked" : ""}> ${category || "All activities"}</label>`).join("")}</fieldset>${FilterPanel("library")}</div></aside>
    <div class="library-results"><div class="results-toolbar"><div><h2 class="result-count" id="result-count" aria-live="polite"></h2></div><label class="sort-label">Sort<select id="sort"><option value="easiest">Easiest first</option><option value="hardest">Hardest first</option><option value="shortest">Shortest video first</option><option value="longest">Longest video first</option></select></label></div>
    <div id="filter-chips" class="filter-chips"></div><div id="category-about"></div><div id="view-switch"></div><div id="library-content"></div></div></div>
    </div>`;
  document.querySelector('#movement-search').value = libraryState.search;
  document.querySelector('#sort').value = libraryState.sort;
  syncFilters();
  updateLibrary();
}
function libraryMatches() {
  const matches = activities.filter(activity => {
    // Only the selected island skill's instruction is pinned; overview and grid stay strict.
    const selectedSkill = libraryState.skills[libraryState.category];
    const keepInstruction = libraryState.view === "island" && selectedSkill &&
      activity.skillTags.length === 1 && activityHasSkill(activity, selectedSkill);
    return matchesActivity(activity, keepInstruction ? emptyFilters() : state.filters,
      libraryState.category, keepInstruction ? "" : libraryState.search, libraryState.skills);
  });
  return sortLibraryActivities(matches);
}
function sortLibraryActivities(items) {
  const byVideo = ['shortest','longest'].includes(libraryState.sort);
  const direction = ['hardest','longest'].includes(libraryState.sort) ? -1 : 1;
  return [...items].sort((a,b) => direction * (
    (byVideo ? a.video.length-b.video.length : a.difficulty-b.difficulty)
    || (!byVideo ? CATEGORIES[a.category].skills.indexOf(a.skill)-CATEGORIES[b.category].skills.indexOf(b.skill) : 0)
    || (byVideo ? a.difficulty-b.difficulty : a.duration-b.duration)
    || a.sessionNumber-b.sessionNumber
    || a.id.localeCompare(b.id)
  ));
}
function updateLibrary() {
  disposeIslandMap();
  const matches = libraryMatches();
  document.querySelector("#result-count").textContent = matches.length ? matches.length + (libraryState.category ? (matches.length === 1 ? " activity" : " activities") : (matches.length === 1 ? " activity matches" : " activities match")) : "Suggested alternatives";
  const chips = FILTER_FIELDS.filter(field => state.filters[field.key]).map(field => {
    const label = field.options.find(([value]) => value === state.filters[field.key])?.[1];
    return `<button class="filter-chip" data-remove-filter="${field.key}" aria-label="Remove ${label} filter">${label} ${icon("close", 14)}</button>`;
  });
  if (libraryState.category) chips.push(`<button class="filter-chip ${categoryClass(libraryState.category)}" data-remove-category aria-label="Remove ${libraryState.category} filter">${libraryState.category} ${icon("close", 14)}</button>`);
  if (libraryState.search) chips.push(`<button class="filter-chip" data-clear-search aria-label="Remove search filter">Search: ${escapeHtml(libraryState.search)} ${icon("close", 14)}</button>`);
  document.querySelector("#filter-chips").innerHTML = chips.join("") + '<button class="text-button" data-clear-filters>Clear all</button>';
  const about = document.querySelector("#category-about");
  const aboutOpen = about.querySelector("details")?.open ?? true;
  about.innerHTML = libraryState.about && libraryState.category ? `<details class="category-about ${categoryClass(libraryState.category)}" ${aboutOpen ? "open" : ""}><summary>About ${libraryState.category}</summary><p>${CATEGORIES[libraryState.category].description}</p></details>` : "";
  document.querySelector("#view-switch").innerHTML = libraryState.category ? `<div class="view-toggle" role="group" aria-label="Library view"><button data-view="island" aria-pressed="${libraryState.view === "island"}">Island view</button><button data-view="grid" aria-pressed="${libraryState.view === "grid"}">Grid</button></div>` : "";
  if (!libraryState.category) libraryState.view = "grid";
  document.querySelector("#library-content").innerHTML = !matches.length ? emptyLibrary() : libraryState.view === "island"
    ? renderIsland(matches)
    : renderGrid(matches);
  if (libraryState.view === "island" && !libraryState.skills[libraryState.category]) mountIslandMap();
  rememberCurrentPage();
}
function emptyLibrary() {
  const recommendations = recommendedActivities(state.filters,libraryState.category,libraryState.search,libraryState.skills);
  const ordered = sortLibraryActivities(recommendations.map(item=>item.activity)).map(activity=>recommendations.find(item=>item.activity.id===activity.id));
  return `<section class="recommendations" aria-label="Suggested alternatives"><div class="recommendation-note"><h3>Try a slightly different setup</h3><p>No activity fits all your selections. These alternatives show what would need to change.</p></div><div class="activity-grid">${ordered.map(({activity,differences}) => `<div class="recommended-item"><p class="recommendation-changes"><strong>Change:</strong> ${differences.map(item=>escapeHtml(item.label)).join(" · ")}</p>${ActivityCard(activity,activity.skill)}</div>`).join("")}</div></section>`;
}
function skillHeader(category) {
  return `<div class="category-section-head ${categoryClass(category)}"><h2>${category}</h2><div class="skill-chips" role="group" aria-label="${category} skills">${["All", ...CATEGORIES[category].skills].map(skill => `<button data-skill="${skill === "All" ? "" : skill}" data-skill-category="${category}" aria-pressed="${(libraryState.skills[category] || "All") === skill}">${skillLabel(skill)}</button>`).join("")}</div></div>`;
}
function renderGrid(matches) {
  return Object.keys(CATEGORIES).filter(category => !libraryState.category || libraryState.category === category).map(category => {
    const selectedSkill = libraryState.skills[category];
    const group = matches.filter(activity => activityInCategory(activity, category) &&
      (!selectedSkill || activityHasSkill(activity, selectedSkill)) &&
      (libraryState.category ||
        category === (Object.keys(CATEGORIES).find(cat => libraryState.skills[cat] && activityHasSkill(activity, libraryState.skills[cat])) || activity.category)));
    if (!group.length) return "";
    return `<section class="library-category">${skillHeader(category)}${group.length ? `<div class="activity-grid">${group.map(activity => ActivityCard(activity, libraryState.skills[category] || activity.skillTags.find(skill => skillCategory(skill) === category))).join("")}</div>` : `<div class="category-empty">${emptyLibrary()}</div>`}</section>`;
  }).join("");
}
