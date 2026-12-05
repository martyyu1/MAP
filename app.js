const main = document.querySelector("#main");
let screen = "home";
let activityId = "";
let toastTimer;
let navigationEntry;
function rememberCurrentPage() {
  if (!navigationEntry) return;
  navigationEntry = {...navigationEntry, scrollY:window.scrollY, teachStep,
    filters:{...state.filters}, library:JSON.parse(JSON.stringify(libraryState))};
  history.replaceState({...history.state, mapNavigation:navigationEntry},'');
}
// Back controls follow actual browser entries, never a guessed category destination.
document.addEventListener('click', event => {
  const back = event.target.closest('[data-back]');
  if (back && !event.ctrlKey && !event.metaKey && !event.shiftKey && event.button === 0) {
    event.preventDefault();
    rememberCurrentPage();
    if (navigationEntry.index > 0) history.back();
    else location.hash = '#/';
    return;
  }
  const link = event.target.closest('a[href^="#/"]');
  if (link?.getAttribute('href') === '#/' && screen === 'home' && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
    state.filters = emptyFilters();
    persist();
    syncFilters();
  }
  if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey) rememberCurrentPage();
},true);
function toast(message) {
  const node = document.querySelector("#toast");
  node.textContent = message;
  node.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { node.hidden = true; }, 3500);
}
function currentActivity() { return findActivity(activityId); }
function route() {
  document.querySelector('#station-dialog')?.close();
  const savedEntry = history.state?.mapNavigation;
  const restoring = savedEntry?.hash === location.hash;
  navigationEntry = restoring ? savedEntry : {hash:location.hash,index:(navigationEntry?.index ?? -1)+1};
  if (restoring && savedEntry.filters) state.filters = {...savedEntry.filters};
  history.replaceState({...history.state,mapNavigation:navigationEntry},'');
  stopVideoPlayer();
  disposeIslandMap();
  const [path, query] = (location.hash.slice(1) || "/").split("?");
  const parts = path.split("/").filter(Boolean);
  screen = parts[0] || "home";
  activityId = parts[1] || "";
  const routeSkill = new URLSearchParams(query).get("skill");
  const rawActivity = activities.find(activity => activity.id === activityId);
  if (rawActivity?.skillTags.includes(routeSkill)) state.lessonFocus[activityId] = routeSkill;
  document.body.classList.toggle("presentation", ["teach", "watch"].includes(screen));
  if (screen === "library") renderLibrary(new URLSearchParams(query), restoring ? savedEntry.library : undefined);
  else if (screen === "saved") renderSaved();
  else if (screen === "profile") renderProfile();
  else if (["activity", "teach", "watch"].includes(screen)) {
    const activity = currentActivity();
    if (!activity) {
      main.innerHTML = '<div class="page empty-state"><h1>Activity not found</h1><a class="button primary" href="#/library">Find Lesson</a></div>';
    } else {
      recordRecent(activity.id);
      if (screen === "activity") renderActivity(activity);
      else if (screen === "teach") {
        if (restoring) teachStep = savedEntry.teachStep ?? 0;
        renderTeach(activity, !restoring);
      }
      else renderWatch(activity);
    }
  } else {
    screen = "home";
    // Home always starts a fresh search, including browser Back and restored entries.
    state.filters = emptyFilters();
    persist();
    renderHome();
  }
  renderTopbar();
  document.title = (currentActivity()?.name || ({ home: "Home", library: "Movement Library", saved: "Saved activities", profile: "Profile" }[screen]) || "MAP") + " · MAP";
  window.scrollTo(0, restoring ? savedEntry.scrollY ?? 0 : 0);
  main.focus({ preventScroll: true });
  rememberCurrentPage();
}
function updateSaveControls(id) {
  const activity = findActivity(id);
  const saved = state.saved.includes(id);
  document.querySelectorAll('[data-save="' + id + '"]').forEach(button => {
    button.classList.toggle("is-saved", saved);
    button.setAttribute("aria-pressed", String(saved));
    button.setAttribute("aria-label", (saved ? "Unsave " : "Save ") + activity.name);
    const text = button.querySelector("span");
    if (text) text.textContent = saved ? "Saved" : "Save";
  });
  renderTopbar();
}
function syncFilters() {
  document.querySelectorAll("[data-filter]").forEach(select => { select.value = state.filters[select.dataset.filter]; });
  document.querySelectorAll('input[name="category"]').forEach(input => { input.checked = input.value === libraryState.category; });
}
function clearFilters() {
  state.filters = emptyFilters();
  libraryState.category = "";
  libraryState.skills = {};
  libraryState.search = "";
  libraryState.about = false;
  libraryState.view = "grid";
  document.querySelector("#movement-search").value = "";
  persist();
  syncFilters();
  updateLibrary();
}
document.addEventListener("input", event => {
  if (event.target.id === "movement-search") {
    libraryState.search = event.target.value;
    updateLibrary();
  }
});
document.addEventListener("change", event => {
  const input = event.target;
  if (input.id === "active-class") {
    if (!state.signedIn || !state.classes.some(classroom => classroom.id === input.value)) return;
    state.activeClassId = input.value;
    persist();
    refreshClassProgress();
    document.querySelector("#active-class").focus();
    toast("Switched to " + currentClass().name + ".");
  }
  if (input.dataset.filter) {
    state.filters[input.dataset.filter] = input.value;
    persist();
    if (screen === "library") updateLibrary();
  }
  if (input.name === "category") {
    libraryState.category = input.value;
    libraryState.about = false;
    libraryState.skills = {};
    libraryState.view = input.value ? "island" : "grid";
    updateLibrary();
  }
  if (input.id === "sort") {
    libraryState.sort = input.value;
    updateLibrary();
  }
  if (input.hasAttribute("data-material")) {
    state.materialChecks[input.dataset.material] = input.checked;
    persist();
  }

});
document.addEventListener("click", event => {
  const target = event.target.closest("button");
  if (!target) return;
  const data = target.dataset;
  if (data.stationPreview) openStationPreview(data.stationPreview);
  if (target.hasAttribute("data-close-station")) document.querySelector('#station-dialog').close();
  if (target.hasAttribute("data-login")) openAccountDialog();
  if (target.hasAttribute("data-demo-login")) {
    state.signedIn = true;
    persist();
    document.querySelector("#account-dialog").close();
    refreshClassProgress();
    toast("Logged in as demo teacher.");
  }
  if (target.hasAttribute("data-logout")) {
    state.signedIn = false;
    persist();
    refreshClassProgress();
    toast("Logged out. Your class progress is saved in this browser.");
  }
  if (target.hasAttribute("data-tip")) {
    const tip = target.nextElementSibling;
    tip.hidden = !tip.hidden;
    target.setAttribute("aria-expanded", String(!tip.hidden));
  }
  if (data.save) {
    const savedActivity = activities.find(activity => activity.id === data.save);
    if (savedActivity?.skillTags.includes(data.saveSkill)) state.lessonFocus[data.save] = data.saveSkill;
    state.saved = state.saved.includes(data.save) ? state.saved.filter(id => id !== data.save) : [...state.saved, data.save];
    persist();
    if (screen === "saved") renderSaved();
    updateSaveControls(data.save);
  }
  if (target.hasAttribute("data-clear-filters")) clearFilters();
  if (data.removeFilter) {
    state.filters[data.removeFilter] = "";
    persist();
    syncFilters();
    updateLibrary();
  }
  if (target.hasAttribute("data-remove-category")) {
    libraryState.category = "";
    libraryState.about = false;
    libraryState.skills = {};
    syncFilters();
    updateLibrary();
  }
  if (target.hasAttribute("data-clear-search")) {
    libraryState.search = "";
    document.querySelector("#movement-search").value = "";
    updateLibrary();
  }
  if (target.hasAttribute("data-skill")) {
    if (!libraryState.category) libraryState.category = data.skillCategory;
    libraryState.skills[data.skillCategory] = data.skill;
    syncFilters();
    updateLibrary();
  }
  if (data.view) {
    libraryState.view = data.view;
    updateLibrary();
  }
  if (data.skillPlace) visitSkillPlace(data.skillPlace);
  if (target.hasAttribute("data-all-skills")) {
    libraryState.skills[libraryState.category] = "";
    updateLibrary();
  }
  if (target.id === "mobile-filters") {
    const expanded = target.getAttribute("aria-expanded") !== "true";
    target.setAttribute("aria-expanded", String(expanded));
    document.querySelector(".filter-sidebar").classList.toggle("expanded", expanded);
  }
  if (data.printActivity) printActivity(data.printActivity);
  if (target.hasAttribute("data-print-materials")) printMaterials();
  if (target.hasAttribute("data-timestamp")) {
    seekLessonVideo(Number(data.timestamp));
  }
  if (data.practiced) {
    const rect = target.getBoundingClientRect();
    const origin = {x:event.clientX || rect.left+rect.width/2,y:event.clientY || rect.top+rect.height/2};
    const previousTotal = classStarTotal();
    const practiced = Boolean(practiceRecords()[data.practiced]);
    const changed = practiced ? unmarkPracticed(data.practiced) : markPracticed(data.practiced);
    if (!changed) return;
    if (screen === "saved") renderSaved();
    else if (screen === "teach") renderTeach(currentActivity(), false);
    else {
      target.outerHTML = PracticeButton(currentActivity());
      const stars = document.querySelector("[data-activity-difficulty] .difficulty");
      if (stars) stars.outerHTML = DifficultyStars(currentActivity());
    }
    renderClassStars();
    if (!practiced) collectClassStars(origin, findActivity(data.practiced).difficulty, previousTotal);
    document.querySelector('[data-practiced="' + data.practiced + '"]').focus({ preventScroll: true });
  }
  if (target.hasAttribute("data-teach-next")) {
    teachStep = Math.min(3, teachStep + 1);
    renderTeach(currentActivity(), false);
    document.querySelector(".teach-copy h1").setAttribute("tabindex", "-1");
    document.querySelector(".teach-copy h1").focus();
  }
  if (target.hasAttribute("data-teach-back")) {
    teachStep = Math.max(0, teachStep - 1);
    renderTeach(currentActivity(), false);
  }
  if (target.hasAttribute("data-replay")) {
    document.querySelector("#clip-feedback").textContent = "Clip placeholder — “" + currentActivity().steps[teachStep].cue + "”";
  }

});
window.addEventListener("hashchange", route);
route();
