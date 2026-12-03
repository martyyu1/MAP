// Skill destinations lead to single-skill instruction, station cards, then paired practice.
let mapDisposer;
let foxTravel;
let foxTravelVersion = 0;
const islandCameras = {};
// Landmarks in the expanded paintings. Detail scenes retain their original crops.
const WORLD_PLACES = Object.fromEntries(Object.entries({
  Run:[21,29], Gallop:[51,29], Hop:[78,31], Jump:[17.5,53.6],
  Leap:[51,52.1], Skip:[78,58.3], Slide:[47.3,85.7],
  Throw:[22,30], Catch:[46.3,30], Toss:[71.7,30.7],
  '1-Hand Strike':[13.6,52.6], '2-Hand Strike':[50.2,52.6],
  Kick:[87.3,52.6], Dribble:[36.1,78.4], Roll:[70.2,78.4]
}).map(([skill,[x,y]]) => [skill,{x,y}]));
function disposeIslandMap() {
  foxTravelVersion++;
  foxTravel?.cancel();
  foxTravel = undefined;
  if (mapDisposer) mapDisposer();
  mapDisposer = undefined;
}
function worldPath(skills) {
  const points = skills.map(skill => [SKILL_PLACES[skill].x * 16, SKILL_PLACES[skill].y * 10]);
  let path = "M" + points[0].join(" ");
  points.slice(1).forEach(([x, y], index) => {
    const [lastX, lastY] = points[index];
    const middle = (lastX + x) / 2;
    path += "C" + middle + " " + lastY + " " + middle + " " + y + " " + x + " " + y;
  });
  return path;
}
function renderIsland(matches) {
  const category = libraryState.category;
  const selected = libraryState.skills[category];
  if (selected) return renderSkillScene(category, selected, matches);
  const skills = CATEGORIES[category].skills;
  return `${skillHeader(category)}
    <section class="world-shell ${categoryClass(category)}" aria-label="${category} island">
      <div class="world-toolbar"><div><h3>${category} island</h3><p>Hover over a skill to meet your guide. Click to explore.</p></div>
        <div class="map-tools" role="group" aria-label="Map zoom"><button data-map-zoom="out" aria-label="Zoom out">−</button><output id="map-zoom-label" aria-live="polite">100%</output><button data-map-zoom="in" aria-label="Zoom in">+</button><button data-map-fit>Fit island</button></div>
      </div>
      <div class="world-viewport" tabindex="0" role="region" aria-label="Interactive island. Drag to move. Use plus and minus to zoom, or arrow keys to pan.">
        <div class="world-canvas">
          <img class="world-extended-art" src="assets/${category === 'Locomotor' ? 'locomotor-expanded-island' : 'object-control-expanded-island-basketball'}.png" alt="" draggable="false">

          ${skills.map(skill => {
            const place = WORLD_PLACES[skill];
            return `<button class="skill-destination" data-skill-place="${skill}" style="--place-x:${place.x}%;--place-y:${place.y}%" aria-label="Explore ${skillLabel(skill)}">

              <span class="place-label"><strong>${skillLabel(skill)}</strong></span>
            </button>`;
          }).join("")}
          <span class="world-fox" aria-hidden="true"><img class="fox-portrait" src="assets/explorer-fox.png" alt="" draggable="false"></span>
        </div>
      </div>
      <p class="map-instructions">Drag to explore · Pinch or use + / − to zoom · Click a skill to see its lessons</p>
    </section>`;
}
function renderSkillScene(category, skill, matches) {
  const lessons = matches.filter(activity => activityInCategory(activity, category) && activityHasSkill(activity, skill));
  const singleLessons = lessons.filter(activity => activity.skillTags.length === 1);
  const combinations = lessons.filter(activity => activity.skillTags.length > 1);
  const stations = stationGallery.filter(station => station.skill === skill);
  return `${skillHeader(category)}
    <section class="skill-stage ${categoryClass(category)}" aria-label="${skillLabel(skill)} lessons">
      <div class="skill-scene-hero">
        <div class="scene-landscape">${IslandArt(category)}</div>
        ${placeArt(skill, "scene-closeup")}
        <div class="skill-scene-copy"><button class="button secondary" data-all-skills>← All skills</button><h3>${skillLabel(skill)}</h3><p class="scene-goal">${skillContent[skill].goal}</p></div>
      </div>
      <div class="scene-lessons">
        <section class="skill-foundation" aria-labelledby="single-skill-title">
          <h2 id="single-skill-title">Learn ${skillLabel(skill)}</h2>
          <div class="skill-foundation-layout">
            <div class="single-skill-videos">${singleLessons.length ? singleLessons.map(activity => ActivityCard(activity, skill)).join("") : '<p class="skill-filter-empty">No single-skill video matches these filters.</p>'}</div>
            <div class="skill-stations"><h3>Practice stations</h3><div class="station-gallery">${stations.map(station => `<button class="station-preview" data-station-preview="${station.page}" aria-label="View ${skillLabel(skill)} ${station.station}"><img src="${station.photo}" alt="${skillLabel(skill)} ${station.station} equipment setup" loading="lazy"><span>${station.station}<span aria-hidden="true">↗</span></span></button>`).join("")}</div></div>
          </div>
        </section>
        <section class="skill-combinations" aria-labelledby="combination-title"><h2 id="combination-title">Recommended combination practice</h2>${combinations.length ? `<div class="activity-grid">${combinations.map(activity => ActivityCard(activity, skill)).join("")}</div>` : '<p class="skill-filter-empty">No combination videos match these filters.</p>'}</section>
      </div>
    </section>`;
}
function openStationPreview(page) {
  const station = stationGallery.find(station => station.page === Number(page));
  if (!station) return;
  const dialog = document.querySelector('#station-dialog');
  dialog.innerHTML = `<div class="station-dialog-toolbar"><h2 id="station-dialog-title">${skillLabel(station.skill)} · ${station.station}</h2><button class="button secondary" data-close-station aria-label="Close station card">${icon("close",24)}</button></div><img class="station-full-card" src="${station.card}" alt="${skillLabel(station.skill)} ${station.station}: full setup card with equipment list"><a class="station-source-link" href="https://drive.google.com/file/d/1KPTETbpy-5Sn1olX-bO4jndgZ_20QqM6/view#page=${station.page}" target="_blank" rel="noopener">Open original station card ↗</a>`;
  dialog.showModal();
}
function mountIslandMap() {
  const viewport = document.querySelector(".world-viewport");
  if (!viewport) return;
  const canvas = viewport.querySelector(".world-canvas");
  const shell = viewport.closest(".world-shell");
  const camera = islandCameras[libraryState.category] ?? { zoom: 1, x: 0, y: 0, fit: 1 };
  islandCameras[libraryState.category] = camera;
  const fox = canvas.querySelector(".world-fox");
  let activePreview;
  const foxHome = {left:"28%",top:"69%"};
  async function guideTo(skill) {
    if (activePreview === skill) return;
    activePreview = skill;
    const version = ++foxTravelVersion;
    const start = {left:getComputedStyle(fox).left,top:getComputedStyle(fox).top};
    foxTravel?.cancel();
    fox.classList.remove("fox-waiting");
    const place = skill ? WORLD_PLACES[skill] : undefined;
    const finish = place ? {left:place.x*16-215+"px",top:place.y*10-48+"px"} : foxHome;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fox.classList.add("fox-travelling");
      foxTravel = fox.animate([start,finish],{duration:500,easing:"ease-in-out",fill:"forwards"});
      await foxTravel.finished.catch(()=>{});
    }
    if (version !== foxTravelVersion) return;
    Object.assign(fox.style,finish);
    foxTravel?.cancel();
    foxTravel = undefined;
    fox.classList.remove("fox-travelling");
    fox.classList.toggle("fox-waiting",Boolean(skill));
  }
  shell.querySelectorAll("[data-skill-place]").forEach(button => {
    button.addEventListener("pointerenter",event=>{if(event.pointerType!=="touch") guideTo(button.dataset.skillPlace);});
    button.addEventListener("focus",()=>guideTo(button.dataset.skillPlace));
  });
  viewport.addEventListener("pointerleave",()=>{if(!viewport.contains(document.activeElement)) guideTo(undefined);});
  viewport.addEventListener("focusout",event=>{if(!viewport.contains(event.relatedTarget)) guideTo(undefined);});
  let initialized = false;
  let suppressClick = false;
  const pointers = new Map();
  let gesture;
  function apply() {
    const scale = camera.fit * camera.zoom;
    // The painted sea/sky extends 400 units sideways and 300 above/below.
    // Never let its outer edge enter the viewport, even after a long drag.
    let minX = viewport.clientWidth - 2000 * scale;
    let maxX = 400 * scale;
    let minY = viewport.clientHeight - 1300 * scale;
    let maxY = 300 * scale;
    if (camera.zoom === 1) {
      // At the overview scale, keep the activity landmarks and their labels visible.
      minX = Math.max(minX, 16 - 140 * scale);
      maxX = Math.min(maxX, viewport.clientWidth - 16 - 1450 * scale);
      minY = Math.max(minY, 16 - 100 * scale);
      maxY = Math.min(maxY, viewport.clientHeight - 64 - 890 * scale);
    }
    camera.x = Math.min(maxX, Math.max(minX, camera.x));
    camera.y = Math.min(maxY, Math.max(minY, camera.y));
    canvas.style.transform = "translate(" + camera.x + "px," + camera.y + "px) scale(" + scale + ")";
    canvas.style.setProperty("--label-scale", 1 / scale);
    canvas.classList.toggle("compact-labels", scale < .3);
    shell.querySelector("#map-zoom-label").textContent = Math.round(camera.zoom * 100) + "%";
    shell.querySelector('[data-map-zoom="out"]').disabled = camera.zoom <= 1;
    shell.querySelector('[data-map-zoom="in"]').disabled = camera.zoom >= 3.5;
  }
  function center() {
    const scale = camera.fit * camera.zoom;
    camera.x = (viewport.clientWidth - 1600 * scale) / 2;
    camera.y = (viewport.clientHeight - 1000 * scale) / 2;
  }
  function resize() {
    // Size the window so both a complete overview and full background coverage fit.
    viewport.style.height = Math.min(580, Math.max(240, viewport.clientWidth * .64)) + "px";
    camera.fit = Math.min(viewport.clientWidth / 1600, viewport.clientHeight / 1000) * .96;
    if (!initialized || camera.zoom === 1) center();
    initialized = true;
    apply();
  }
  function zoom(value, anchorX = viewport.clientWidth / 2, anchorY = viewport.clientHeight / 2) {
    const next = Math.min(3.5, Math.max(1, value));
    const ratio = next / camera.zoom;
    camera.x = anchorX - (anchorX - camera.x) * ratio;
    camera.y = anchorY - (anchorY - camera.y) * ratio;
    camera.zoom = next;
    apply();
  }
  shell.querySelector('[data-map-zoom="in"]').addEventListener("click", () => zoom(camera.zoom * 1.25));
  shell.querySelector('[data-map-zoom="out"]').addEventListener("click", () => zoom(camera.zoom / 1.25));
  shell.querySelector("[data-map-fit]").addEventListener("click", () => {
    camera.zoom = 1;
    center();
    apply();
  });
  viewport.addEventListener("keydown", event => {
    if (event.target !== viewport) return;
    const actions = {
      ArrowLeft: () => { camera.x += 60; },
      ArrowRight: () => { camera.x -= 60; },
      ArrowUp: () => { camera.y += 60; },
      ArrowDown: () => { camera.y -= 60; },
      "+": () => zoom(camera.zoom * 1.25),
      "=": () => zoom(camera.zoom * 1.25),
      "-": () => zoom(camera.zoom / 1.25)
    };
    if (actions[event.key]) {
      event.preventDefault();
      actions[event.key]();
      apply();
    }
  });
  viewport.addEventListener("wheel", event => {
    if (!event.ctrlKey && !event.metaKey) return;
    event.preventDefault();
    const rect = viewport.getBoundingClientRect();
    zoom(camera.zoom * Math.exp(-event.deltaY * .006), event.clientX - rect.left, event.clientY - rect.top);
  }, { passive: false });
  function beginGesture() {
    const values = [...pointers.values()];
    gesture = { x: camera.x, y: camera.y, zoom: camera.zoom, start: values[0] };
    if (values.length === 2) {
      gesture.distance = Math.hypot(values[1].x - values[0].x, values[1].y - values[0].y);
    }
  }
  viewport.addEventListener("pointerdown", event => {
    suppressClick = false;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (!event.target.closest("button")) viewport.setPointerCapture(event.pointerId);
    viewport.classList.add("is-dragging");
    beginGesture();
  });
  viewport.addEventListener("pointermove", event => {
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const values = [...pointers.values()];
    if (values.length === 2 && gesture.distance) {
      suppressClick = true;
      viewport.setPointerCapture(event.pointerId);
      const distance = Math.hypot(values[1].x - values[0].x, values[1].y - values[0].y);
      const rect = viewport.getBoundingClientRect();
      zoom(gesture.zoom * distance / gesture.distance, (values[0].x + values[1].x) / 2 - rect.left, (values[0].y + values[1].y) / 2 - rect.top);
    } else {
      const dx = event.clientX - gesture.start.x;
      const dy = event.clientY - gesture.start.y;
      suppressClick = Math.abs(dx) + Math.abs(dy) > 6;
      if (suppressClick) viewport.setPointerCapture(event.pointerId);
      camera.x = gesture.x + dx;
      camera.y = gesture.y + dy;
      apply();
    }
  });
  function endPointer(event) {
    pointers.delete(event.pointerId);
    if (pointers.size) beginGesture();
    else viewport.classList.remove("is-dragging");
  }
  viewport.addEventListener("pointerup", endPointer);
  viewport.addEventListener("pointercancel", endPointer);
  viewport.addEventListener("click", event => {
    if (suppressClick) {
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    }
  }, true);
  const observer = new ResizeObserver(resize);
  observer.observe(viewport);
  resize();
  mapDisposer = () => observer.disconnect();
}

// Hover moves the guide; one click opens lessons on every device.
function visitSkillPlace(skill) {
  if (!CATEGORIES[libraryState.category]?.skills.includes(skill)) return;
  libraryState.skills[libraryState.category] = skill;
  updateLibrary();
}
