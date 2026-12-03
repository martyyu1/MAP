// Keep the storage key so existing saved activities survive the upgrade.
const STORAGE_KEY = "map-v06";
const emptyFilters = () => ({ group: "", space: "", time: "", equipment: "" });
const defaultState = () => ({
  saved: [], recent: [], filters: emptyFilters(),
  materialChecks: {},
  signedIn: false, activeClassId: "sunflower"
});
let stored;
try { stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem("map-v05") ?? localStorage.getItem("map-v02")); } catch {}
const state = {
  ...defaultState(), ...stored,
  filters: { ...emptyFilters(), ...stored?.filters },
  lessonFocus: { ...stored?.lessonFocus },
  // Older versions had one shared history. Preserve it in the first class.
  classes: stored?.classes ?? [
    { id: "sunflower", name: "Sunflower Class", practiced: stored?.practiced ?? {} },
    { id: "bluebird", name: "Bluebird Class", practiced: {} }
  ]
};
// Retire the old cumulative time choices without changing other saved filters.
state.filters.time = ({"under-5":"up-to-5", "10-20":"10-15"})[state.filters.time] ?? state.filters.time;
state.filters.equipment = ({"Nothing needed":"none", "Things in my room":"required", "Needs gathering":"required"})[state.filters.equipment] ?? state.filters.equipment;
for (const field of FILTER_FIELDS) if (!field.options.some(([value]) => value === state.filters[field.key])) state.filters[field.key] = "";
delete state.showClassStars;
delete state.practiced;
delete state.starAwards;
// Totals now come directly from completed activities, including older records.
state.classes.forEach(classroom => { delete classroom.starAwards; });
if (!state.classes.some(classroom => classroom.id === state.activeClassId)) {
  state.activeClassId = state.classes[0].id;
}
const knownIds = new Set(activities.map(activity => activity.id));
state.saved = [...new Set(state.saved)].filter(id => knownIds.has(id));
state.recent = [...new Set(state.recent)].filter(id => knownIds.has(id)).slice(0, 5);
function currentClass() {
  return state.classes.find(classroom => classroom.id === state.activeClassId);
}
function practiceRecords() {
  return state.signedIn ? currentClass().practiced : {};
}
function classStarTotal() {
  const practiced = practiceRecords();
  return activities.reduce((total, activity) => total + (practiced[activity.id] ? activity.difficulty : 0), 0);
}
function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch { toast("Browser storage is unavailable. Changes will last for this visit."); }
}
function findActivity(id) {
  const activity = activities.find(activity => activity.id === id);
  return activity ? lessonForSkill(activity, state.lessonFocus[id] ?? activity.skill) : undefined;
}
function markPracticed(id) {
  if (!state.signedIn) {
    openAccountDialog();
    return false;
  }
  const classroom = currentClass();
  if (!classroom.practiced[id]) {
    classroom.practiced[id] = new Date().toISOString();
    persist();
    toast("Marked as practiced for " + classroom.name + ".");
  }
  return true;
}
// Undoing completion also updates the derived class-star total.
function unmarkPracticed(id) {
  if (!state.signedIn) {
    openAccountDialog();
    return false;
  }
  const classroom = currentClass();
  delete classroom.practiced[id];
  persist();
  toast("Practice mark removed for " + classroom.name + ".");
  return true;
}
function recordRecent(id) {
  state.recent = [id, ...state.recent.filter(item => item !== id)].slice(0, 5);
  persist();
}
function matchesActivity(activity, filters = state.filters, category = "", search = "", skills = {}) {
  const relevantCategories = category ? [category] : activity.categories;
  const skillMatch = relevantCategories.some(cat => activityInCategory(activity, cat) &&
    (!skills[cat] || activityHasSkill(activity, skills[cat])));
  return skillMatch &&
    (!search || (activity.name + " " + activity.sessionTitle + " " + activity.sourceSkillTags.join(" ") + " " + activity.sourceSkillTags.map(skillLabel).join(" ")).toLowerCase().includes(search.toLowerCase().trim())) &&
    (!filters.group || activity.groups.includes(filters.group)) &&
    (!filters.space || activity.space === "Either" || activity.space === filters.space) &&
    matchesTimeRange(activity.duration, filters.time) &&
    (!filters.equipment || activity.equipment === filters.equipment);
}
function combinedMaterials() {
  const materials = new Map();
  state.saved.forEach(id => {
    findActivity(id).materials.forEach(material => {
      const key = material.name.toLowerCase();
      const existing = materials.get(key) ?? { key, name: material.name, alternatives: new Set(), activities: [] };
      existing.alternatives.add(material.substitution);
      existing.activities.push(findActivity(id).name);
      materials.set(key, existing);
    });
  });
  return [...materials.values()].sort((a, b) => a.name.localeCompare(b.name));
}

// Non-overlapping classroom-duration groups: 10 minutes belongs to 5–10.
function matchesTimeRange(minutes, range) {
  if (!range) return true;
  if (range === "up-to-5") return minutes <= 5;
  if (range === "5-10") return minutes > 5 && minutes <= 10;
  if (range === "10-15") return minutes > 10 && minutes <= 15;
  return false;
}

// Exact matches stay strict. Alternatives disclose every relaxed constraint.
function activityDifferences(activity, filters = state.filters, category = "", search = "", skills = {}) {
  const differences = [];
  for (const field of FILTER_FIELDS) {
    if (filters[field.key] && !matchesActivity(activity, {...emptyFilters(), [field.key]:filters[field.key]})) {
      const actual = field.key === "time" ? activity.duration + " min" : field.key === "equipment" ? (activity.equipment === "none" ? "Equipment not needed" : "Equipment needed") : field.key === "group" ? activity.group : activity.space;
      differences.push({key:field.key, label:actual, weight:field.key === "equipment" ? 20 : field.key === "space" ? 10 : 5});
    }
  }
  if (category && !activityInCategory(activity, category)) differences.push({key:"category",label:activity.category,weight:40});
  const selectedSkill = Object.values(skills).find(Boolean);
  if (selectedSkill && !activityHasSkill(activity, selectedSkill)) differences.push({key:"skill",label:activity.skill,weight:30});
  if (search && !matchesActivity(activity,emptyFilters(),"",search)) differences.push({key:"search",label:"Different search terms",weight:50});
  return differences;
}
function recommendedActivities(filters = state.filters, category = "", search = "", skills = {}) {
  return activities.map(activity => {
    const differences = activityDifferences(activity,filters,category,search,skills);
    return {activity,differences,score:differences.reduce((sum,item)=>sum+item.weight,0)};
  }).sort((a,b)=>a.score-b.score||a.activity.duration-b.activity.duration).slice(0,3);
}
