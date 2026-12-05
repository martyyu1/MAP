function materialsChecklist(activity) {
  return activity.materials.length ? `<ul class="materials-list">${activity.materials.map(material => `<li><span class="material-name">${escapeHtml(material.name)}</span><small>Don't have it? Use ${escapeHtml(material.substitution.toLowerCase())}.</small></li>`).join("")}</ul>` : '<p>Nothing needed.</p>';
}
function photoPlaceholder(activity, step, index) {
  return `<div class="photo-placeholder">${ActivityArt(activity, "Step " + (index + 1) + " illustration placeholder")}<span>Step ${index + 1} photo placeholder</span></div>`;
}
function chapterList(activity, large = false) {
  return `<div class="timestamp-list ${large ? "large-timestamps" : ""}">${activity.video.chapters.map(chapter => `<button data-timestamp="${chapter.time}" aria-label="Seek to ${formatTime(chapter.time)}, ${chapter.label}"><span class="timestamp-thumb" aria-hidden="true">${ActivityArt(activity)}</span><span class="timestamp-time">${formatTime(chapter.time)}</span><span>${chapter.label}</span></button>`).join("")}</div>`;
}
function videoPlayer(activity, large = false) {
  if (activity.localVideo) return `<div class="embedded-video ${large ? "watch-player" : ""}"><video id="lesson-native-video" controls playsinline preload="metadata" poster="${activity.poster}" src="${activity.localVideo}" aria-label="${escapeHtml(activity.sessionTitle)}"></video></div><p class="source-link"><a href="${activity.video.url}" target="_blank" rel="noopener">Open on Google Drive ↗</a></p>`;
  if (activity.provider === "drive") return `<div class="embedded-video ${large ? "watch-player" : ""}"><iframe id="lesson-video" data-provider="drive" src="https://drive.google.com/file/d/${activity.driveFileId}/preview" title="${escapeHtml(activity.sessionTitle)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div><p class="source-link"><a href="${activity.video.url}" target="_blank" rel="noopener">Open on Google Drive ↗</a></p>`;
  const params = new URLSearchParams({ enablejsapi: "1", playsinline: "1", hl: "en", rel: "0", origin: location.origin });
  return `<div class="embedded-video ${large ? "watch-player" : ""}"><iframe id="lesson-video" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(activity.videoId)}?${escapeHtml(params)}" title="${escapeHtml(activity.sessionTitle)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
    <p class="player-status" role="status" hidden></p><p class="source-link"><a href="${activity.video.url}" target="_blank" rel="noopener">Open on YouTube ↗</a></p>`;
}
function renderActivity(activity) {
  document.querySelector("#main").innerHTML = `<div class="page activity-page ${categoryClass(activity.category)}"><a class="back-link" data-back href="#/library?category=${encodeURIComponent(activity.category)}&skill=${encodeURIComponent(activity.skill)}">← Back</a>
    <div class="activity-title"><div class="activity-heading"><h1>${activity.name}</h1><span class="difficulty-caption" data-activity-difficulty><strong>Difficulty</strong> ${DifficultyStars(activity)}</span></div><div class="activity-practice-controls"><span class="activity-class-context">${state.signedIn ? "Practice for " + escapeHtml(currentClass().name) : "Log in to track class practice"}</span>${PracticeButton(activity)}</div></div>
    <div class="activity-actions"><a class="button primary" href="#/teach/${activity.id}">Teach ${icon("play")}</a>${SaveButton(activity, true)}<button class="button secondary" data-print-activity="${activity.id}">${icon("print")} Print setup handout</button></div>
    
    <div class="activity-preparation"><section class="video-section" aria-label="Instructional video">${videoPlayer(activity)}${activity.video.chapters.length ? `<h2>Video timestamps</h2>${chapterList(activity)}` : ""}</section>
      <aside class="setup-panel"><h2>Materials</h2>${materialsChecklist(activity)}<p class="plan-context">${activity.planName}. ${activity.planNote}</p><a class="station-reference" href="assets/map-stations.pdf#page=${activity.stationSource.page}" target="_blank" rel="noopener">MAP station card · page ${activity.stationSource.page} ↗</a><h2>Setup</h2><p>${activity.setup}</p></aside></div>
    <section class="steps-section" aria-labelledby="steps-title"><h2 id="steps-title">Set up and steps</h2><ol class="steps-list">${activity.steps.map((step, i) => `<li>${photoPlaceholder(activity, step, i)}<div><span class="step-number">${i + 1}</span><h3>${step.title}</h3><p>${step.text}</p><blockquote>“${step.cue}”</blockquote></div></li>`).join("")}</ol><p class="practice-prompt">Then let children practice.</p></section>
    <section class="adjustments" aria-label="Adapt the activity">${adjustment(activity, "easier", "Make it easier")}${adjustment(activity, "challenge", "Add a challenge")}</section>
    <section class="related-section"><h2>More ways to practice ${skillLabel(activity.skill)}</h2><div class="activity-grid">${activity.related.map(findActivity).map(related => ActivityCard(related, activity.skill)).join("")}</div></section></div>`;
  mountVideoPlayer();
}
function adjustment(activity, kind, title) {
  return `<details class="adjustment"><summary>${title}</summary><ul>${activity[kind].map(change => `<li>${escapeHtml(change)}</li>`).join("")}</ul><p><strong>Good for:</strong> ${activity[kind + "Good"]}</p></details>`;
}
