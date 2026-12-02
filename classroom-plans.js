// Equipment transcribed from MAP Stations_Print Cardsfinal.pdf.
// Station-to-session assignment and teaching adaptations are prototype plans.
const STATION_CARDS = [{"skill": "1-Hand Strike", "station": "Station 1", "page": 1, "items": ["Tape", "Batting Tee", "Tennis Ball", "Rainbow Flat Hoops", "Foam Lollipop Paddles"]}, {"skill": "1-Hand Strike", "station": "Station 2", "page": 2, "items": ["Tape", "Tennis Ball", "Rainbow Flat Hoops", "Foam Lollipop Paddles"]}, {"skill": "1-Hand Strike", "station": "Station 3", "page": 3, "items": ["Tape", "ResisDent Ball (S,M,L)", "Foam Lollipop Paddles"]}, {"skill": "2-Hand Strike", "station": "Station 1", "page": 5, "items": ["Tape", "Batting Tee", "ResisDent Ball (S,M,L)", "Plastic Baseball Bats"]}, {"skill": "2-Hand Strike", "station": "Station 2", "page": 6, "items": ["Tape", "Batting Tee", "ResisDent Ball (S,M,L)", "Plastic Baseball Bats", "Rainbow Flat Hoops"]}, {"skill": "Catch", "station": "Station 1", "page": 7, "items": ["Rainbow Flat Hoops", "Beach Balls", "Rainbow Fleece Balls", "Multi-Purpose Balls 3“", "Rainbow Juggling Scarves"]}, {"skill": "Catch", "station": "Station 2", "page": 8, "items": ["Rainbow Fleece Balls", "Stay-N-Play Spots"]}, {"skill": "Dribble", "station": "Station 1", "page": 9, "items": ["Targets", "Rainbow Playground Balls (S,M,L)", "Rainbow Bean Bags", "Rainbow Flat Hoops"]}, {"skill": "Dribble", "station": "Station 2", "page": 10, "items": ["Tape", "Rainbow Plastic Cones", "Rainbow Playground Balls (S,M,L)", "Rainbow Bean Bags", "Rainbow Flat Hoops"]}, {"skill": "Dribble", "station": "Station 3", "page": 11, "items": ["Tape", "Rainbow Plastic Cones", "Rainbow Playground Balls (S,M,L)", "Rainbow Bean Bags", "Rainbow Flat Hoops"]}, {"skill": "Gallop", "station": "Station 1", "page": 13, "items": ["Arrow", "Screamin' Orange Agility Ladders", "Rainbow Stay-N-Step Agility Ladders"]}, {"skill": "Gallop", "station": "Station 2", "page": 14, "items": ["Tape", "Arrows"]}, {"skill": "Gallop", "station": "Station 3", "page": 15, "items": ["Tape", "Arrows", "Rainbow Plastic Cones"]}, {"skill": "Hop", "station": "Station 1", "page": 17, "items": ["Tape", "Speed Jump Ropes"]}, {"skill": "Hop", "station": "Station 2", "page": 18, "items": ["Tape", "Stay-N-Play Spots"]}, {"skill": "Hop", "station": "Station 3", "page": 19, "items": ["Tape", "Stay-N-Play Spots", "ProTuff Dome Cones", "UltraFit Training Hurdles"]}, {"skill": "Jump", "station": "Station 1", "page": 21, "items": ["Tape", "Stay-N-Play Spots", "ProTuff Dome Cones", "UltraFit Training Hurdles"]}, {"skill": "Jump", "station": "Station 2", "page": 22, "items": ["Rainbow Flat Hoops"]}, {"skill": "Jump", "station": "Station 3", "page": 23, "items": ["Tape", "Rainbow Flat Hoops", "Rainbow Bean Bags", "Marker"]}, {"skill": "Kick", "station": "Station 1", "page": 25, "items": ["Tape", "Rainbow Plastic Cones", "Rainbow Bean Bags", "Rainbow Playground Balls (S,M,L)", "Pop-Up Soccer Goals"]}, {"skill": "Kick", "station": "Station 2", "page": 26, "items": ["Tape", "Rainbow Bean Bags", "Rainbow Playground Balls (S,M,L)", "Rainbow Flat Hoops"]}, {"skill": "Leap", "station": "Station 1", "page": 27, "items": ["Tape, Stay-N-Play Spots", "ProTuff Dome Cones", "UltraFit Training Hurdles"]}, {"skill": "Leap", "station": "Station 2", "page": 28, "items": ["Tape", "Arrows"]}, {"skill": "Roll", "station": "Station 1", "page": 29, "items": ["Tape", "Rainbow Plastic Cones", "Rainbow Fleece Balls", "Multi-Purpose Balls 3\"", "Multi-Purpose Balls 4\"", "Pop-Up Soccer Goals"]}, {"skill": "Roll", "station": "Station 2", "page": 30, "items": ["Tape", "Rainbow Plastic Cones", "Rainbow Fleece Balls", "Multi-Purpose Balls 4“", "Rainbow Flat Hoops"]}, {"skill": "Roll", "station": "Station 3", "page": 31, "items": ["Tape", "Rainbow Plastic Cones", "Rainbow Fleece Balls", "Multi-Purpose Balls 4“", "Rainbow Flat Hoops"]}, {"skill": "Run", "station": "Station 1", "page": 33, "items": ["Tape", "Arrows"]}, {"skill": "Run", "station": "Station 2", "page": 34, "items": ["Tape", "Arrows"]}, {"skill": "Run", "station": "Station 3", "page": 35, "items": ["Tape", "Arrows", "Rainbow Plastic Cones"]}, {"skill": "Skip", "station": "Station 1", "page": 37, "items": ["Tape", "Arrows"]}, {"skill": "Skip", "station": "Station 2", "page": 38, "items": ["Tape", "Arrows"]}, {"skill": "Skip", "station": "Station 3", "page": 39, "items": ["Tape", "Arrows", "Rainbow Plastic Cones"]}, {"skill": "Slide", "station": "Station 1", "page": 41, "items": ["Arrows", "Agility Ladders", "Stay-N-Step Agility Ladders"]}, {"skill": "Slide", "station": "Station 2", "page": 42, "items": ["Tape", "Arrows"]}, {"skill": "Throw", "station": "Station 1", "page": 43, "items": ["Tape", "Rainbow Bean Bags", "Multi-Purpose Balls 4“", "Targets", "Arrows"]}, {"skill": "Throw", "station": "Station 2", "page": 44, "items": ["Tape", "Rainbow Fleece Balls", "Multi-Purpose Balls 4“", "Rainbow Flat Hoops"]}, {"skill": "Toss", "station": "Station 1", "page": 45, "items": ["Tape", "Rainbow Bean Bags", "Multi-Purpose Balls 4“", "Targets", "Arrows"]}, {"skill": "Toss", "station": "Station 2", "page": 46, "items": ["Tape", "Rainbow Fleece Balls", "Multi-Purpose Balls 4“", "Rainbow Flat Hoops"]}, {"skill": "Toss", "station": "Station 3", "page": 47, "items": ["Tape", "Rainbow Fleece Balls", "Multi-Purpose Balls 4“", "Rainbow Flat Hoops"]}, {"skill": "Toss", "station": "Bonus", "page": 48, "items": ["Rainbow Fleece Balls", "Stay-N-Play Spots"]}];
function equipmentAlternative(name) {
  if (/Tee/i.test(name)) return "A stable low ball stand";
  if (/Bats/i.test(name)) return "A lightweight foam bat";
  if (/Paddles/i.test(name)) return "A lightweight foam paddle";
  if (/Ball/i.test(name)) return /Playground|ResisDent/i.test(name) ? "A soft ball that bounces" : "A soft, lightweight ball";
  if (/Bean Bags/i.test(name)) return "Rolled socks";
  if (/Hoops/i.test(name)) return "Flat floor circles";
  if (/Spots/i.test(name)) return "Non-slip floor markers";
  if (/Cones/i.test(name)) return "Flat floor markers";
  if (/Hurdles/i.test(name)) return "Low foam obstacles";
  if (/Ladders/i.test(name)) return "A flat ladder pattern made with floor tape";
  if (/Ropes/i.test(name)) return "A flat floor-tape line";
  if (/Targets|Goals/i.test(name)) return "A clear target marked on the floor";
  if (/Arrows|Arrow/i.test(name)) return "Directions indicated by the teacher";
  if (/Scarves/i.test(name)) return "A lightweight fabric scarf";
  if (/Tape/i.test(name)) return "Existing floor lines";
  return "An equivalent classroom item";
}
function classroomPlan(skill, index) {
  const stations = STATION_CARDS.filter(card => card.skill === skill);
  const card = stations[index % stations.length];
  const locomotor = ["Run", "Gallop", "Hop", "Jump", "Leap", "Skip", "Slide"].includes(skill);
  const noEquipment = locomotor && index % 2 === 0;
  // Short movement breaks: 5 min. Partner/marker practice: 10 min.
  // Striking, obstacle routes and cone dribbling need setup/rotations: 15 min.
  const demandingStation = /2-Hand Strike/.test(skill) || card.items.some(item => /Tee|Hurdles|Ladders|Goals/.test(item)) || (skill === "Dribble" && card.items.some(item => /Cones/.test(item)));
  const quickPractice = noEquipment && !["Leap", "Skip"].includes(skill) || ["Catch", "Throw", "Toss"].includes(skill) && index === 0;
  const duration = quickPractice ? 5 : !noEquipment && demandingStation ? 15 : 10;
  const space = (skill === "Run" && duration > 5) || (["Kick", "1-Hand Strike", "2-Hand Strike"].includes(skill) && duration === 15) ? "Outdoor" : "Either";
  const materials = noEquipment ? [] : card.items.map(name => ({ name, substitution: equipmentAlternative(name) }));
  const arrangement = locomotor
    ? noEquipment ? "Use existing landmarks as start and finish points. Leave a clear path and space between children; no markers or obstacles are needed." : "Arrange the listed station equipment along a clear movement path, keeping landing areas unobstructed."
    : /Strike/.test(skill) ? "Set up one striking lane per turn. Keep waiting children behind the hitter and outside the swing area. Place the listed targets beyond the ball."
    : skill === "Kick" ? "Place the ball in a clear lane facing the goal or floor target. Keep other children beside or behind the kicker."
    : ["Throw", "Toss"].includes(skill) ? "Set up a clear throwing line and targets. Children throw in one direction and retrieve objects together on the teacher's signal."
    : skill === "Catch" ? "Give each pair a clear space. Start close together with a soft object and leave room between pairs."
    : skill === "Roll" ? "Create a clear rolling lane to a partner or target. Keep balls low and leave space between lanes."
    : "Give each child a clear practice space with the listed ball and station markers. Keep moving lanes apart.";
  return {
    duration, space, materials, equipment: noEquipment ? "none" : "required",
    groups: ["Small group", "Whole class"], group: "Small group or whole class",
    groupGuidance: "Small group: take turns or work in pairs. Whole class: use parallel spaces or rotating stations so children have room to move.",
    planName: noEquipment ? "No-equipment practice" : card.skill + " " + card.station,
    stationSource: { page: card.page, label: card.skill + " " + card.station },
    planNote: noEquipment ? "A simplified practice of the primary movement using existing landmarks. The original station card uses equipment." : "Practice the primary movement using the equipment from this MAP station.",
    setup: arrangement + (space === "Outdoor" ? " Use an open outdoor area." : " Use a clear indoor activity area or a level outdoor space."),
    timePlan: duration === 5 ? "1 min demonstrate · 3 min practice · 1 min finish" : duration === 10 ? "2 min demonstrate and set up · 6 min practice · 2 min finish" : "3 min demonstrate and set up · 10 min practice and rotations · 2 min finish"
  };
}
