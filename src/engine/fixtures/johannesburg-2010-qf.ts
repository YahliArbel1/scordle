// 2010 FIFA World Cup, quarter-final: Uruguay 1–1 Ghana after extra time;
// Uruguay won 4–2 on penalties. Suárez handled on the line in the last
// minute of extra time and Gyan's penalty hit the crossbar.
//
// Checked against Wikipedia "2010 FIFA World Cup knockout stage" and TNT
// Sports (line-up page): both agree on both starting XIs, shirt numbers and
// the used substitutes. Fox Sports (AP "Uruguay-Ghana Sums") also lists the
// same starters and substitutions. ESPN's line-up page for this match is
// empty.
// Extra time and the shootout: Wikipedia ("aet", "penaltyscore=4–2"), ESPN
// ("Uruguay win 4-2 on penalties"), ESPN's "Classic clashes" story and
// Bleacher Report (Mensah and Adiyiah missed for Ghana).
// Goals also checked against ESPN's "Classic clashes" story:
// - Muntari: a long-range shot "deep into first-half stoppage time"
//   (ESPN); 45+2 (Wikipedia). No assist.
// - Forlán: a free kick (Wikipedia "with a free kick", ESPN "curled a free
//   kick beyond a helpless Richard Kingson").
// Uncertain:
// - Unused substitutes (9 Uruguay, 8 Ghana): TNT Sports only. TNT gives
//   initials; first names are the players' usual names, except "R. Ayew"
//   and "S. Ahorlu", written as printed.

import type { Match } from "../types";

export const johannesburg2010Qf: Match = {
  id: "2010-07-02-wc-qf-uru-gha",
  pool: "daily",
  competitionId: "wc",
  competition: "FIFA World Cup — Quarter-final",
  date: "2010-07-02",
  venue: "Soccer City, Johannesburg",
  // Suárez handled on the line (Wikipedia, ESPN, Bleacher Report).
  // Approved by the user.
  hint: "Suárez's handball on the line.",
  // difficulty-rater, approved by the user 2026-12-05 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "uru",
    name: "Uruguay",
    colors: { primary: "#5eb6e4", secondary: "#000000" },
    players: [
      { id: "muslera", name: "Fernando Muslera", number: 1 },
      { id: "m-pereira", name: "Maxi Pereira", number: 16 },
      { id: "lugano", name: "Diego Lugano", number: 2 },
      { id: "victorino", name: "Mauricio Victorino", number: 6 },
      { id: "fucile", name: "Jorge Fucile", number: 4 },
      { id: "a-fernandez", name: "Álvaro Fernández", number: 20 },
      { id: "d-perez", name: "Diego Pérez", number: 15 },
      { id: "arevalo-rios", name: "Egidio Arévalo Ríos", number: 17 },
      { id: "cavani", name: "Edinson Cavani", number: 7 },
      { id: "suarez", name: "Luis Suárez", number: 9 },
      { id: "forlan", name: "Diego Forlán", number: 10 },
      { id: "scotti", name: "Andrés Scotti", number: 19, sub: true },
      { id: "lodeiro", name: "Nicolás Lodeiro", number: 14, sub: true },
      { id: "abreu", name: "Sebastián Abreu", number: 13, sub: true },
      { id: "godin", name: "Diego Godín", number: 3, sub: true },
      { id: "gargano", name: "Walter Gargano", number: 5, sub: true },
      { id: "eguren", name: "Sebastián Eguren", number: 8, sub: true },
      { id: "a-pereira", name: "Álvaro Pereira", number: 11, sub: true },
      { id: "castillo", name: "Juan Castillo", number: 12, sub: true },
      { id: "i-gonzalez", name: "Ignacio González", number: 18, sub: true },
      { id: "s-fernandez", name: "Sebastián Fernández", number: 21, sub: true },
      { id: "caceres", name: "Martín Cáceres", number: 22, sub: true },
      { id: "m-silva", name: "Martín Silva", number: 23, sub: true },
    ],
  },
  awayTeam: {
    id: "gha",
    name: "Ghana",
    colors: { primary: "#ffffff", secondary: "#006b3f" },
    players: [
      { id: "kingson", name: "Richard Kingson", number: 22 },
      { id: "paintsil", name: "John Paintsil", number: 4 },
      { id: "vorsah", name: "Isaac Vorsah", number: 15 },
      { id: "mensah", name: "John Mensah", number: 5 },
      { id: "sarpei", name: "Hans Sarpei", number: 2 },
      { id: "annan", name: "Anthony Annan", number: 6 },
      { id: "inkoom", name: "Samuel Inkoom", number: 7 },
      { id: "asamoah", name: "Kwadwo Asamoah", number: 21 },
      { id: "kp-boateng", name: "Kevin-Prince Boateng", number: 23 },
      { id: "muntari", name: "Sulley Muntari", number: 11 },
      { id: "gyan", name: "Asamoah Gyan", number: 3 },
      { id: "appiah", name: "Stephen Appiah", number: 10, sub: true },
      { id: "adiyiah", name: "Dominic Adiyiah", number: 18, sub: true },
      { id: "agyei", name: "Daniel Agyei", number: 1, sub: true },
      { id: "d-boateng", name: "Derek Boateng", number: 9, sub: true },
      { id: "tagoe", name: "Prince Tagoe", number: 12, sub: true },
      { id: "amoah", name: "Matthew Amoah", number: 14, sub: true },
      { id: "ahorlu", name: "S. Ahorlu", number: 16, sub: true },
      { id: "ayew", name: "R. Ayew", number: 17, sub: true },
      { id: "addy", name: "Lee Addy", number: 19, sub: true },
      { id: "owusu-abeyie", name: "Quincy Owusu-Abeyie", number: 20, sub: true },
    ],
  },
  finalScore: { home: 1, away: 1 },
  // Shootout: Wikipedia ("penaltyscore=4–2") and ESPN ("Uruguay win 4-2 on
  // penalties").
  extraTime: true,
  // Kicks: Wikipedia's match box lists each team's kicks in order; Muslera
  // saved from Mensah and Adiyiah, and Maxi Pereira "hit his penalty over the
  // bar" (Wikipedia). Bleacher Report: Abreu "scored the decisive shoot out
  // winner" and Muslera made two saves. Uruguay kicked first: Ghana took only
  // four kicks, so Abreu's fifth could only have ended it if Uruguay started.
  // Uncertain: the order of each team's takers is from Wikipedia only.
  penalties: {
    home: 4,
    away: 2,
    kicks: [
      { team: "home", taker: "forlan", result: "scored" },
      { team: "away", taker: "gyan", result: "scored" },
      { team: "home", taker: "victorino", result: "scored" },
      { team: "away", taker: "appiah", result: "scored" },
      { team: "home", taker: "scotti", result: "scored" },
      { team: "away", taker: "mensah", result: "saved" },
      { team: "home", taker: "m-pereira", result: "missed" },
      { team: "away", taker: "adiyiah", result: "saved" },
      { team: "home", taker: "abreu", result: "scored" },
    ],
  },
  events: [
    // A long-range shot (Wikipedia, ESPN).
    { type: "goal", team: "away", minute: 45, extra: 2, scorer: "muntari", assist: null, ownGoal: false },
    // A free kick (Wikipedia, ESPN).
    { type: "goal", team: "home", minute: 55, extra: 0, scorer: "forlan", assist: null, ownGoal: false, kind: "free-kick" },
  ],
};
