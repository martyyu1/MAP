function renderSaved() {
  const saved = state.saved.map(findActivity);
  document.querySelector("#main").innerHTML = `<div class="page saved-page"><a class="back-link" data-back href="#/library">← Back</a><h1>Saved activities</h1>
    ${saved.length ? `<ul class="saved-list">${saved.map(activity => `<li class="saved-row ${categoryClass(activity.category)}"><a class="saved-thumb" href="#/activity/${activity.id}" aria-label="Open ${activity.name}"><img src="https://i.ytimg.com/vi/${activity.videoId}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360"></a><div class="saved-info"><span class="category-label">${skillLabel(activity.skill)}</span><h2><a href="#/activity/${activity.id}">${activity.name}</a></h2><div class="saved-meta">${DifficultyStars(activity)}${EffortPill(activity.effort)}<span>${activity.duration} min</span></div></div><div class="saved-actions">${SaveButton(activity)}</div></li>`).join("")}</ul>` : '<div class="empty-state"><h2>Your saved activities will appear here.</h2><p>Tap the heart on an activity to save it for later.</p><a class="button primary" href="#/library">Find Lesson</a></div>'}
    </div>`;
}
function combinedMaterialsMarkup() {
  const materials = combinedMaterials();
  return materials.length ? `<ul class="combined-materials">${materials.map(material => `<li><label><input type="checkbox" data-material="${escapeHtml(material.key)}" ${state.materialChecks[material.key] ? "checked" : ""}><span><strong>${material.name}</strong><small>Don't have it? Use ${escapeHtml([...material.alternatives].join(" or ").toLowerCase())}.</small><small>For ${material.activities.join(" · ")}</small></span></label></li>`).join("")}</ul>` : '<p class="empty-strip">No materials to gather from your saved activities.</p>';
}
