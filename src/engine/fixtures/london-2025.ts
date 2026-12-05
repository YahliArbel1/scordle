// 2024–25 UEFA Champions League, quarter-final first leg: Arsenal 3–0
// Real Madrid. Declan Rice scored two free kicks (UEFA.com: "sublime Declan
// Rice free-kicks").
//
// Checked against Wikipedia "2024–25 UEFA Champions League knockout phase"
// (scorers and minutes; no line-ups), ESPN (gameId 733608: line-ups with
// numbers, both benches, commentary) and UEFA.com's report ("Arsenal 3-0 Real
// Madrid": the starting XIs, the substitutions and the goals). ESPN and UEFA
// agree on both starting XIs and the substitutes who came on.
// - Rice's two goals: free kicks (UEFA "Rice curls in stunning free-kick",
//   "Second Rice free-kick"; ESPN "from a free kick"). No assist.
// - Merino: Lewis-Skelly's pass (ESPN "Assisted by Myles Lewis-Skelly"; UEFA
//   "from a Myles Lewis-Skelly pass").
// No extra time: a first leg (ESPN "Match ends, Arsenal 3, Real Madrid 0").
// Uncertain:
// - Unused substitutes (7 Arsenal, 9 Real Madrid): ESPN only. ESPN gives
//   initials, so first names are the players' usual names.

import type { Match } from "../types";

export const london2025: Match = {
  id: "2025-04-08-ucl-qf-ars-rma",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Quarter-final, first leg",
  date: "2025-04-08",
  venue: "Emirates Stadium, London",
  // UEFA.com: "sublime Declan Rice free-kicks". Approved by the user.
  hint: "Declan Rice's sublime free kicks.",
  // difficulty-rater, approved by the user 2026-12-05 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "ars",
    name: "Arsenal",
    colors: { primary: "#ef0107", secondary: "#ffffff" },
    players: [
      { id: "raya", name: "David Raya", number: 22 },
      { id: "timber", name: "Jurriën Timber", number: 12 },
      { id: "saliba", name: "William Saliba", number: 2 },
      { id: "kiwior", name: "Jakub Kiwior", number: 15 },
      { id: "lewis-skelly", name: "Myles Lewis-Skelly", number: 49 },
      { id: "odegaard", name: "Martin Ødegaard", number: 8 },
      { id: "partey", name: "Thomas Partey", number: 5 },
      { id: "rice", name: "Declan Rice", number: 41 },
      { id: "saka", name: "Bukayo Saka", number: 7 },
      { id: "merino", name: "Mikel Merino", number: 23 },
      { id: "martinelli", name: "Gabriel Martinelli", number: 11 },
      { id: "trossard", name: "Leandro Trossard", number: 19, sub: true },
      { id: "tierney", name: "Kieran Tierney", number: 3, sub: true },
      { id: "white", name: "Ben White", number: 4, sub: true },
      { id: "neto", name: "Neto", number: 32, sub: true },
      { id: "butler-oyedeji", name: "Nathan Butler-Oyedeji", number: 37, sub: true },
      { id: "gower", name: "Jimi Gower", number: 44, sub: true },
      { id: "nwaneri", name: "Ethan Nwaneri", number: 53, sub: true },
      { id: "jorginho", name: "Jorginho", number: 20, sub: true },
      { id: "setford", name: "Tommy Setford", number: 36, sub: true },
      { id: "zinchenko", name: "Oleksandr Zinchenko", number: 17, sub: true },
    ],
  },
  awayTeam: {
    id: "rma",
    name: "Real Madrid",
    colors: { primary: "#ffffff", secondary: "#00529f" },
    players: [
      { id: "courtois", name: "Thibaut Courtois", number: 1 },
      { id: "rudiger", name: "Antonio Rüdiger", number: 22 },
      { id: "asencio", name: "Raúl Asencio", number: 35 },
      { id: "alaba", name: "David Alaba", number: 4 },
      { id: "valverde", name: "Federico Valverde", number: 8 },
      { id: "modric", name: "Luka Modrić", number: 10 },
      { id: "camavinga", name: "Eduardo Camavinga", number: 6 },
      { id: "bellingham", name: "Jude Bellingham", number: 5 },
      { id: "rodrygo", name: "Rodrygo", number: 11 },
      { id: "mbappe", name: "Kylian Mbappé", number: 9 },
      { id: "vinicius", name: "Vinícius Júnior", number: 7 },
      { id: "vazquez", name: "Lucas Vázquez", number: 17, sub: true },
      { id: "f-garcia", name: "Fran García", number: 20, sub: true },
      { id: "brahim", name: "Brahim Díaz", number: 21, sub: true },
      { id: "chema-andres", name: "Chema Andrés", number: 36, sub: true },
      { id: "f-gonzalez", name: "Fran González", number: 26, sub: true },
      { id: "guler", name: "Arda Güler", number: 15, sub: true },
      { id: "endrick", name: "Endrick", number: 16, sub: true },
      { id: "g-garcia", name: "Gonzalo García", number: 30, sub: true },
      { id: "vallejo", name: "Jesús Vallejo", number: 18, sub: true },
      { id: "aguado", name: "Lorenzo Aguado", number: 39, sub: true },
      { id: "mestre", name: "Sergio Mestre", number: 34, sub: true },
      { id: "jacobo-ramon", name: "Jacobo Ramón", number: 31, sub: true },
    ],
  },
  finalScore: { home: 3, away: 0 },
  events: [
    // A free kick (UEFA, ESPN).
    { type: "goal", team: "home", minute: 58, extra: 0, scorer: "rice", assist: null, ownGoal: false, kind: "free-kick" },
    // A free kick (UEFA, ESPN).
    { type: "goal", team: "home", minute: 70, extra: 0, scorer: "rice", assist: null, ownGoal: false, kind: "free-kick" },
    // Lewis-Skelly's pass (ESPN, UEFA).
    { type: "goal", team: "home", minute: 75, extra: 0, scorer: "merino", assist: "lewis-skelly", ownGoal: false },
  ],
};
