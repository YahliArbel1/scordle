// UEFA Champions League 2022–23, Group H, matchday 4: Maccabi Haifa 2–0 Juventus,
// 11 October 2022, Sammy Ofer Stadium, Haifa.
//
// Sources:
// - ESPN match/line-ups page (gameId 652635): starting XI and full bench with
//   numbers, substitutions, goals with minutes, venue, full names.
// - TNT Sports live-lineup page (mtc1351212): XI and full bench with numbers
//   (12 Haifa and 11 Juventus substitutes, same players and numbers as ESPN).
// - Juventus.com match report: line-ups, unused substitutes, substitutions,
//   how the first goal came about.
// - UEFA.com Italian match report and English Tuesday round-up: line-ups,
//   substitutions, set-ups of both goals.
// - Walla Sport live blog and Sport1 (Maariv) match report, in Hebrew:
//   line-ups, substitutions, set-ups of both goals.
//
// Assists:
// - Atzili's first: Cornud's cross (UEFA.com, Juventus.com, Walla, Sport1).
// - Atzili's second: Pierrot's pass (UEFA.com round-up, Walla, Sport1).
//
// Uncertain:
// - Name spellings: "Roei Fuchs" (ESPN; TNT "Fuchs", Juventus.com "Fucs");
//   "Roi Mishpati" (Wikipedia, TNT; ESPN "Roei Mashpati");
//   "Maor Levi" (ESPN; Juventus.com "Levi", TNT "Levy"); "Raz Meir"
//   (ESPN prints "Yosef Raz Meir", TNT and Juventus.com "Meir");
//   "Frantzdy Pierrot" follows UEFA.com (ESPN "Frantz Pierrot").

import type { Match } from "../../types";

export const haifa2022Juv: Match = {
  id: "2022-10-11-ucl-group-hai-juv",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Group H",
  date: "2022-10-11",
  venue: "Sammy Ofer Stadium, Haifa",
  // Hint: UEFA.com round-up ("ended a 20-year wait", first since beating Man United
  // in October 2002), Walla and Sport1. Approved by the user.
  hint: "Haifa's first Champions League group win in 20 years.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 1, score: 1, scorers: 1 },
  homeTeam: {
    id: "hai",
    name: "Maccabi Haifa",
    colors: { primary: "#00703c", secondary: "#ffffff" },
    players: [
      { id: "cohen", name: "Josh Cohen", number: 44 },
      { id: "sundgren", name: "Daniel Sundgren", number: 2 },
      { id: "goldberg", name: "Sean Goldberg", number: 3 },
      { id: "batubinsika", name: "Dylan Batubinsika", number: 19 },
      { id: "cornud", name: "Pierre Cornud", number: 27 },
      { id: "mohamed", name: "Ali Mohamed", number: 4 },
      { id: "lavi", name: "Neta Lavi", number: 6 },
      { id: "chery", name: "Tjaronn Chery", number: 10 },
      { id: "atzili", name: "Omer Atzili", number: 7 },
      { id: "pierrot", name: "Frantzdy Pierrot", number: 9 },
      { id: "david", name: "Dean David", number: 21 },
      { id: "tchibota", name: "Mavis Tchibota", number: 11, sub: true },
      { id: "menachem", name: "Sun Menachem", number: 12, sub: true },
      { id: "rukavytsya", name: "Nikita Rukavytsya", number: 13, sub: true },
      { id: "arad", name: "Ofri Arad", number: 15, sub: true },
      { id: "abu-fani", name: "Mohammad Abu Fani", number: 16, sub: true },
      { id: "meir", name: "Raz Meir", number: 22, sub: true },
      { id: "seck", name: "Abdoulaye Seck", number: 30, sub: true },
      { id: "levi", name: "Maor Levi", number: 33, sub: true },
      { id: "eliyahu", name: "Inon Eliyahu", number: 36, sub: true },
      { id: "gershon", name: "Rami Gershon", number: 55, sub: true },
      { id: "fuchs", name: "Roei Fuchs", number: 77, sub: true },
      { id: "mishpati", name: "Roi Mishpati", number: 90, sub: true },
    ],
  },
  awayTeam: {
    id: "juv",
    name: "Juventus",
    colors: { primary: "#000000", secondary: "#ffffff" },
    players: [
      { id: "szczesny", name: "Wojciech Szczęsny", number: 1 },
      { id: "danilo", name: "Danilo", number: 6 },
      { id: "bonucci", name: "Leonardo Bonucci", number: 19 },
      { id: "rugani", name: "Daniele Rugani", number: 24 },
      { id: "alex-sandro", name: "Alex Sandro", number: 12 },
      { id: "cuadrado", name: "Juan Cuadrado", number: 11 },
      { id: "paredes", name: "Leandro Paredes", number: 32 },
      { id: "rabiot", name: "Adrien Rabiot", number: 25 },
      { id: "mckennie", name: "Weston McKennie", number: 8 },
      { id: "di-maria", name: "Ángel Di María", number: 22 },
      { id: "vlahovic", name: "Dušan Vlahović", number: 9 },
      { id: "bremer", name: "Bremer", number: 3, sub: true },
      { id: "locatelli", name: "Manuel Locatelli", number: 5, sub: true },
      { id: "milik", name: "Arkadiusz Milik", number: 14, sub: true },
      { id: "gatti", name: "Federico Gatti", number: 15, sub: true },
      { id: "kostic", name: "Filip Kostić", number: 17, sub: true },
      { id: "kean", name: "Moise Kean", number: 18, sub: true },
      { id: "miretti", name: "Fabio Miretti", number: 20, sub: true },
      { id: "pinsoglio", name: "Carlo Pinsoglio", number: 23, sub: true },
      { id: "soule", name: "Matías Soulé", number: 30, sub: true },
      { id: "perin", name: "Mattia Perin", number: 36, sub: true },
      { id: "fagioli", name: "Nicolò Fagioli", number: 44, sub: true },
    ],
  },
  finalScore: { home: 2, away: 0 },
  events: [
    // Cornud's cross, Atzili forced it in.
    { type: "goal", team: "home", minute: 7, extra: 0, scorer: "atzili", assist: "cornud", ownGoal: false },
    // Chery started the move, Pierrot fed Atzili, a left-footed shot into the top corner.
    { type: "goal", team: "home", minute: 42, extra: 0, scorer: "atzili", assist: "pierrot", ownGoal: false },
  ],
};
