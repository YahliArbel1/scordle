// UEFA Champions League 2022–23, Group H, matchday 3: Juventus 3–1 Maccabi Haifa,
// 5 October 2022, Juventus Stadium (Allianz Stadium), Turin.
//
// Sources:
// - English Wikipedia "2022–23 UEFA Champions League group stage" and
//   "2022–23 Maccabi Haifa F.C. season": score, scorers, minutes, venue,
//   attendance (28,498); Haifa squad numbers.
// - English Wikipedia "2022–23 Juventus FC season": Juventus squad numbers.
// - ESPN line-ups page (gameId 652632): starting XI and full bench with
//   numbers, substitutions, goals with minutes.
// - Fox Sports box score: XI and full bench with numbers (12 substitutes
//   each, same players as ESPN), goals with minutes and assists. It prints
//   some Juventus numbers twice (8, 11); ESPN and Wikipedia's squad list
//   agree on Paredes 32, Kostić 17 and Milik 14 (used).
// - Juventus.com match report: line-ups, unused substitutes, substitutions,
//   how the goals came about.
// - ESPN match report: how each goal came about.
// - Sport1 (Maariv) match report and Walla Sport article, in Hebrew.
//
// Assists:
// - Rabiot's first: Di María's pass in behind (ESPN report, Juventus.com,
//   Sport1, Fox Sports).
// - Vlahović: Di María's ball from midfield (ESPN report, Fox Sports;
//   Sport1 "another smart ball from the Argentine").
// - David: Chery's through ball (ESPN report, Fox Sports, Yahoo Sports).
// - Rabiot's second: header from Di María's corner (ESPN report,
//   Juventus.com, Fox Sports; Sport1 "from a set piece").
// - Walla: Di María gave three assists in the match.
//
// Uncertain:
// - Rabiot's first goal: 35' (ESPN, Wikipedia group-stage article, Fox
//   Sports, Sport1) or 36' (Juventus.com, Wikipedia Haifa season). 35 used,
//   as on Transfermarkt (checked by the user).
// - Name spellings follow the Haifa–Juventus return match file:
//   "Dolev Haziza" (Juventus.com, Wikipedia; ESPN "Hazizia"); "Roei Fuchs"
//   (Juventus.com and Wikipedia "Fucs"); "Roi Mishpati"
//   (Juventus.com, Wikipedia; ESPN "Mashpati"); "Maor Levi" (Fox Sports); "Inon Eliyahu" (Wikipedia; Fox
//   "Yinon Elyaho"); "Sun Menachem" (Wikipedia "Menahem").

import type { Match } from "../../types";

export const turin2022Mhf: Match = {
  id: "2022-10-05-ucl-group-juv-hai",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Group H",
  date: "2022-10-05",
  venue: "Juventus Stadium, Turin",
  // Hint: the dates of this match and the return in Haifa (haifa-2022-juv.ts). Approved by the user.
  hint: "Haifa's visit to Turin, days before hosting Juventus.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 2, score: 3, scorers: 2 },
  homeTeam: {
    id: "juv",
    name: "Juventus",
    colors: { primary: "#000000", secondary: "#ffffff" },
    players: [
      { id: "szczesny", name: "Wojciech Szczęsny", number: 1 },
      { id: "cuadrado", name: "Juan Cuadrado", number: 11 },
      { id: "bremer", name: "Bremer", number: 3 },
      { id: "danilo", name: "Danilo", number: 6 },
      { id: "de-sciglio", name: "Mattia De Sciglio", number: 2 },
      { id: "mckennie", name: "Weston McKennie", number: 8 },
      { id: "paredes", name: "Leandro Paredes", number: 32 },
      { id: "rabiot", name: "Adrien Rabiot", number: 25 },
      { id: "di-maria", name: "Ángel Di María", number: 22 },
      { id: "vlahovic", name: "Dušan Vlahović", number: 9 },
      { id: "kostic", name: "Filip Kostić", number: 17 },
      { id: "locatelli", name: "Manuel Locatelli", number: 5, sub: true },
      { id: "alex-sandro", name: "Alex Sandro", number: 12, sub: true },
      { id: "milik", name: "Arkadiusz Milik", number: 14, sub: true },
      { id: "gatti", name: "Federico Gatti", number: 15, sub: true },
      { id: "kean", name: "Moise Kean", number: 18, sub: true },
      { id: "bonucci", name: "Leonardo Bonucci", number: 19, sub: true },
      { id: "miretti", name: "Fabio Miretti", number: 20, sub: true },
      { id: "pinsoglio", name: "Carlo Pinsoglio", number: 23, sub: true },
      { id: "rugani", name: "Daniele Rugani", number: 24, sub: true },
      { id: "soule", name: "Matías Soulé", number: 30, sub: true },
      { id: "perin", name: "Mattia Perin", number: 36, sub: true },
      { id: "fagioli", name: "Nicolò Fagioli", number: 44, sub: true },
    ],
  },
  awayTeam: {
    id: "hai",
    name: "Maccabi Haifa",
    colors: { primary: "#00703c", secondary: "#ffffff" },
    players: [
      { id: "cohen", name: "Josh Cohen", number: 44 },
      { id: "sundgren", name: "Daniel Sundgren", number: 2 },
      { id: "seck", name: "Abdoulaye Seck", number: 30 },
      { id: "batubinsika", name: "Dylan Batubinsika", number: 19 },
      { id: "goldberg", name: "Sean Goldberg", number: 3 },
      { id: "cornud", name: "Pierre Cornud", number: 27 },
      { id: "mohamed", name: "Ali Mohamed", number: 4 },
      { id: "chery", name: "Tjaronn Chery", number: 10 },
      { id: "abu-fani", name: "Mohammad Abu Fani", number: 16 },
      { id: "tchibota", name: "Mavis Tchibota", number: 11 },
      { id: "pierrot", name: "Frantzdy Pierrot", number: 9 },
      { id: "lavi", name: "Neta Lavi", number: 6, sub: true },
      { id: "atzili", name: "Omer Atzili", number: 7, sub: true },
      { id: "haziza", name: "Dolev Haziza", number: 8, sub: true },
      { id: "menachem", name: "Sun Menachem", number: 12, sub: true },
      { id: "rukavytsya", name: "Nikita Rukavytsya", number: 13, sub: true },
      { id: "arad", name: "Ofri Arad", number: 15, sub: true },
      { id: "david", name: "Dean David", number: 21, sub: true },
      { id: "levi", name: "Maor Levi", number: 33, sub: true },
      { id: "eliyahu", name: "Inon Eliyahu", number: 36, sub: true },
      { id: "gershon", name: "Rami Gershon", number: 55, sub: true },
      { id: "fuchs", name: "Roei Fuchs", number: 77, sub: true },
      { id: "mishpati", name: "Roi Mishpati", number: 90, sub: true },
    ],
  },
  finalScore: { home: 3, away: 1 },
  events: [
    // Di María's pass in behind the defence, Rabiot finished high into the net.
    { type: "goal", team: "home", minute: 35, extra: 0, scorer: "rabiot", assist: "di-maria", ownGoal: false },
    // Di María found Vlahović unmarked from midfield.
    { type: "goal", team: "home", minute: 50, extra: 0, scorer: "vlahovic", assist: "di-maria", ownGoal: false },
    // Chery's through ball, David rounded Szczęsny.
    { type: "goal", team: "away", minute: 75, extra: 0, scorer: "david", assist: "chery", ownGoal: false },
    // Di María's corner, Rabiot's header.
    { type: "goal", team: "home", minute: 83, extra: 0, scorer: "rabiot", assist: "di-maria", ownGoal: false },
  ],
};
