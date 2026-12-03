// Original photos and complete cards extracted from the supplied MAP Stations PDF.
const stationGallery = [
  {
    "skill": "1-Hand Strike",
    "station": "Station 1",
    "page": 1,
    "items": [
      "Tape",
      "Batting Tee",
      "Tennis Ball",
      "Rainbow Flat Hoops",
      "Foam Lollipop Paddles"
    ],
    "photo": "assets/stations/station-1-photo.jpg",
    "card": "assets/stations/station-1-card.jpg"
  },
  {
    "skill": "1-Hand Strike",
    "station": "Station 2",
    "page": 2,
    "items": [
      "Tape",
      "Tennis Ball",
      "Rainbow Flat Hoops",
      "Foam Lollipop Paddles"
    ],
    "photo": "assets/stations/station-2-photo.jpg",
    "card": "assets/stations/station-2-card.jpg"
  },
  {
    "skill": "1-Hand Strike",
    "station": "Station 3",
    "page": 3,
    "items": [
      "Tape",
      "ResisDent Ball (S,M,L)",
      "Foam Lollipop Paddles"
    ],
    "photo": "assets/stations/station-3-photo.jpg",
    "card": "assets/stations/station-3-card.jpg"
  },
  {
    "skill": "2-Hand Strike",
    "station": "Station 1",
    "page": 5,
    "items": [
      "Tape",
      "Batting Tee",
      "ResisDent Ball (S,M,L)",
      "Plastic Baseball Bats"
    ],
    "photo": "assets/stations/station-5-photo.jpg",
    "card": "assets/stations/station-5-card.jpg"
  },
  {
    "skill": "2-Hand Strike",
    "station": "Station 2",
    "page": 6,
    "items": [
      "Tape",
      "Batting Tee",
      "ResisDent Ball (S,M,L)",
      "Plastic Baseball Bats",
      "Rainbow Flat Hoops"
    ],
    "photo": "assets/stations/station-6-photo.jpg",
    "card": "assets/stations/station-6-card.jpg"
  },
  {
    "skill": "Catch",
    "station": "Station 1",
    "page": 7,
    "items": [
      "Rainbow Flat Hoops",
      "Beach Balls",
      "Rainbow Fleece Balls",
      "Multi-Purpose Balls 3\u201c",
      "Rainbow Juggling Scarves"
    ],
    "photo": "assets/stations/station-7-photo.jpg",
    "card": "assets/stations/station-7-card.jpg"
  },
  {
    "skill": "Catch",
    "station": "Station 2",
    "page": 8,
    "items": [
      "Rainbow Fleece Balls",
      "Stay-N-Play Spots"
    ],
    "photo": "assets/stations/station-8-photo.jpg",
    "card": "assets/stations/station-8-card.jpg"
  },
  {
    "skill": "Dribble",
    "station": "Station 1",
    "page": 9,
    "items": [
      "Targets",
      "Rainbow Playground Balls (S,M,L)",
      "Rainbow Bean Bags",
      "Rainbow Flat Hoops"
    ],
    "photo": "assets/stations/station-9-photo.jpg",
    "card": "assets/stations/station-9-card.jpg"
  },
  {
    "skill": "Dribble",
    "station": "Station 2",
    "page": 10,
    "items": [
      "Tape",
      "Rainbow Plastic Cones",
      "Rainbow Playground Balls (S,M,L)",
      "Rainbow Bean Bags",
      "Rainbow Flat Hoops"
    ],
    "photo": "assets/stations/station-10-photo.jpg",
    "card": "assets/stations/station-10-card.jpg"
  },
  {
    "skill": "Dribble",
    "station": "Station 3",
    "page": 11,
    "items": [
      "Tape",
      "Rainbow Plastic Cones",
      "Rainbow Playground Balls (S,M,L)",
      "Rainbow Bean Bags",
      "Rainbow Flat Hoops"
    ],
    "photo": "assets/stations/station-11-photo.jpg",
    "card": "assets/stations/station-11-card.jpg"
  },
  {
    "skill": "Gallop",
    "station": "Station 1",
    "page": 13,
    "items": [
      "Arrow",
      "Screamin' Orange Agility Ladders",
      "Rainbow Stay-N-Step Agility Ladders"
    ],
    "photo": "assets/stations/station-13-photo.jpg",
    "card": "assets/stations/station-13-card.jpg"
  },
  {
    "skill": "Gallop",
    "station": "Station 2",
    "page": 14,
    "items": [
      "Tape",
      "Arrows"
    ],
    "photo": "assets/stations/station-14-photo.jpg",
    "card": "assets/stations/station-14-card.jpg"
  },
  {
    "skill": "Gallop",
    "station": "Station 3",
    "page": 15,
    "items": [
      "Tape",
      "Arrows",
      "Rainbow Plastic Cones"
    ],
    "photo": "assets/stations/station-15-photo.jpg",
    "card": "assets/stations/station-15-card.jpg"
  },
  {
    "skill": "Hop",
    "station": "Station 1",
    "page": 17,
    "items": [
      "Tape",
      "Speed Jump Ropes"
    ],
    "photo": "assets/stations/station-17-photo.jpg",
    "card": "assets/stations/station-17-card.jpg"
  },
  {
    "skill": "Hop",
    "station": "Station 2",
    "page": 18,
    "items": [
      "Tape",
      "Stay-N-Play Spots"
    ],
    "photo": "assets/stations/station-18-photo.jpg",
    "card": "assets/stations/station-18-card.jpg"
  },
  {
    "skill": "Hop",
    "station": "Station 3",
    "page": 19,
    "items": [
      "Tape",
      "Stay-N-Play Spots",
      "ProTuff Dome Cones",
      "UltraFit Training Hurdles"
    ],
    "photo": "assets/stations/station-19-photo.jpg",
    "card": "assets/stations/station-19-card.jpg"
  },
  {
    "skill": "Jump",
    "station": "Station 1",
    "page": 21,
    "items": [
      "Tape",
      "Stay-N-Play Spots",
      "ProTuff Dome Cones",
      "UltraFit Training Hurdles"
    ],
    "photo": "assets/stations/station-21-photo.jpg",
    "card": "assets/stations/station-21-card.jpg"
  },
  {
    "skill": "Jump",
    "station": "Station 2",
    "page": 22,
    "items": [
      "Rainbow Flat Hoops"
    ],
    "photo": "assets/stations/station-22-photo.jpg",
    "card": "assets/stations/station-22-card.jpg"
  },
  {
    "skill": "Jump",
    "station": "Station 3",
    "page": 23,
    "items": [
      "Tape",
      "Rainbow Flat Hoops",
      "Rainbow Bean Bags",
      "Marker"
    ],
    "photo": "assets/stations/station-23-photo.jpg",
    "card": "assets/stations/station-23-card.jpg"
  },
  {
    "skill": "Kick",
    "station": "Station 1",
    "page": 25,
    "items": [
      "Tape",
      "Rainbow Plastic Cones",
      "Rainbow Bean Bags",
      "Rainbow Playground Balls (S,M,L)",
      "Pop-Up Soccer Goals"
    ],
    "photo": "assets/stations/station-25-photo.jpg",
    "card": "assets/stations/station-25-card.jpg"
  },
  {
    "skill": "Kick",
    "station": "Station 2",
    "page": 26,
    "items": [
      "Tape",
      "Rainbow Bean Bags",
      "Rainbow Playground Balls (S,M,L)",
      "Rainbow Flat Hoops"
    ],
    "photo": "assets/stations/station-26-photo.jpg",
    "card": "assets/stations/station-26-card.jpg"
  },
  {
    "skill": "Leap",
    "station": "Station 1",
    "page": 27,
    "items": [
      "Tape, Stay-N-Play Spots",
      "ProTuff Dome Cones",
      "UltraFit Training Hurdles"
    ],
    "photo": "assets/stations/station-27-photo.jpg",
    "card": "assets/stations/station-27-card.jpg"
  },
  {
    "skill": "Leap",
    "station": "Station 2",
    "page": 28,
    "items": [
      "Tape",
      "Arrows"
    ],
    "photo": "assets/stations/station-28-photo.jpg",
    "card": "assets/stations/station-28-card.jpg"
  },
  {
    "skill": "Roll",
    "station": "Station 1",
    "page": 29,
    "items": [
      "Tape",
      "Rainbow Plastic Cones",
      "Rainbow Fleece Balls",
      "Multi-Purpose Balls 3\"",
      "Multi-Purpose Balls 4\"",
      "Pop-Up Soccer Goals"
    ],
    "photo": "assets/stations/station-29-photo.jpg",
    "card": "assets/stations/station-29-card.jpg"
  },
  {
    "skill": "Roll",
    "station": "Station 2",
    "page": 30,
    "items": [
      "Tape",
      "Rainbow Plastic Cones",
      "Rainbow Fleece Balls",
      "Multi-Purpose Balls 4\u201c",
      "Rainbow Flat Hoops"
    ],
    "photo": "assets/stations/station-30-photo.jpg",
    "card": "assets/stations/station-30-card.jpg"
  },
  {
    "skill": "Roll",
    "station": "Station 3",
    "page": 31,
    "items": [
      "Tape",
      "Rainbow Plastic Cones",
      "Rainbow Fleece Balls",
      "Multi-Purpose Balls 4\u201c",
      "Rainbow Flat Hoops"
    ],
    "photo": "assets/stations/station-31-photo.jpg",
    "card": "assets/stations/station-31-card.jpg"
  },
  {
    "skill": "Run",
    "station": "Station 1",
    "page": 33,
    "items": [
      "Tape",
      "Arrows"
    ],
    "photo": "assets/stations/station-33-photo.jpg",
    "card": "assets/stations/station-33-card.jpg"
  },
  {
    "skill": "Run",
    "station": "Station 2",
    "page": 34,
    "items": [
      "Tape",
      "Arrows"
    ],
    "photo": "assets/stations/station-34-photo.jpg",
    "card": "assets/stations/station-34-card.jpg"
  },
  {
    "skill": "Run",
    "station": "Station 3",
    "page": 35,
    "items": [
      "Tape",
      "Arrows",
      "Rainbow Plastic Cones"
    ],
    "photo": "assets/stations/station-35-photo.jpg",
    "card": "assets/stations/station-35-card.jpg"
  },
  {
    "skill": "Skip",
    "station": "Station 1",
    "page": 37,
    "items": [
      "Tape",
      "Arrows"
    ],
    "photo": "assets/stations/station-37-photo.jpg",
    "card": "assets/stations/station-37-card.jpg"
  },
  {
    "skill": "Skip",
    "station": "Station 2",
    "page": 38,
    "items": [
      "Tape",
      "Arrows"
    ],
    "photo": "assets/stations/station-38-photo.jpg",
    "card": "assets/stations/station-38-card.jpg"
  },
  {
    "skill": "Skip",
    "station": "Station 3",
    "page": 39,
    "items": [
      "Tape",
      "Arrows",
      "Rainbow Plastic Cones"
    ],
    "photo": "assets/stations/station-39-photo.jpg",
    "card": "assets/stations/station-39-card.jpg"
  },
  {
    "skill": "Slide",
    "station": "Station 1",
    "page": 41,
    "items": [
      "Arrows",
      "Agility Ladders",
      "Stay-N-Step Agility Ladders"
    ],
    "photo": "assets/stations/station-41-photo.jpg",
    "card": "assets/stations/station-41-card.jpg"
  },
  {
    "skill": "Slide",
    "station": "Station 2",
    "page": 42,
    "items": [
      "Tape",
      "Arrows"
    ],
    "photo": "assets/stations/station-42-photo.jpg",
    "card": "assets/stations/station-42-card.jpg"
  },
  {
    "skill": "Throw",
    "station": "Station 1",
    "page": 43,
    "items": [
      "Tape",
      "Rainbow Bean Bags",
      "Multi-Purpose Balls 4\u201c",
      "Targets",
      "Arrows"
    ],
    "photo": "assets/stations/station-43-photo.jpg",
    "card": "assets/stations/station-43-card.jpg"
  },
  {
    "skill": "Throw",
    "station": "Station 2",
    "page": 44,
    "items": [
      "Tape",
      "Rainbow Fleece Balls",
      "Multi-Purpose Balls 4\u201c",
      "Rainbow Flat Hoops"
    ],
    "photo": "assets/stations/station-44-photo.jpg",
    "card": "assets/stations/station-44-card.jpg"
  },
  {
    "skill": "Toss",
    "station": "Station 1",
    "page": 45,
    "items": [
      "Tape",
      "Rainbow Bean Bags",
      "Multi-Purpose Balls 4\u201c",
      "Targets",
      "Arrows"
    ],
    "photo": "assets/stations/station-45-photo.jpg",
    "card": "assets/stations/station-45-card.jpg"
  },
  {
    "skill": "Toss",
    "station": "Station 2",
    "page": 46,
    "items": [
      "Tape",
      "Rainbow Fleece Balls",
      "Multi-Purpose Balls 4\u201c",
      "Rainbow Flat Hoops"
    ],
    "photo": "assets/stations/station-46-photo.jpg",
    "card": "assets/stations/station-46-card.jpg"
  },
  {
    "skill": "Toss",
    "station": "Station 3",
    "page": 47,
    "items": [
      "Tape",
      "Rainbow Fleece Balls",
      "Multi-Purpose Balls 4\u201c",
      "Rainbow Flat Hoops"
    ],
    "photo": "assets/stations/station-47-photo.jpg",
    "card": "assets/stations/station-47-card.jpg"
  }
];
