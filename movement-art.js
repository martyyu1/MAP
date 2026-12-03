// Detail scenes crop the same seamless island image used by the world map.
function movementArt(skill, extraClass = "") {
  const category = skillCategory(skill);
  const {x,y} = SKILL_PLACES[skill];
  const filename = category === "Locomotor" ? "locomotor-integrated-island" : "object-control-integrated-island-basketball";
  const cropX = Math.max(0, Math.min(1120, x * 16 - 240));
  const cropY = Math.max(0, Math.min(600, (y - 4) * 10 - 200));
  // A fixed viewBox crops the landmark; uniform SVG scaling keeps animals in proportion.
  return `<svg class="integrated-detail ${extraClass}" viewBox="${cropX} ${cropY} 480 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><image href="assets/${filename}.png" width="1600" height="1000" preserveAspectRatio="xMidYMid slice" /></svg>`;
}
