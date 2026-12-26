// 2017–18 UEFA Champions League, quarter-final second leg: Roma 3–0
// Barcelona (4–4 on aggregate, Roma through on away goals). UEFA: "the
// joint-second biggest comeback in Champions League history" and "a maiden
// UEFA Champions League semi-final"; ESPN: "Barcelona crash out of
// Champions League after shock loss to Roma".
//
// Wikipedia ("2017–18 UEFA Champions League knockout phase") has the scorers
// but no line-ups, so the line-ups are checked against ESPN (gameId 509298,
// line-ups, report and commentary) and TNT Sports (live-lineup page): both
// agree on both starting XIs, shirt numbers, the full benches, the
// substitutions and the goals.
// - 58' De Rossi: penalty after Piqué fouled Džeko (ESPN report; Wikipedia,
//   TNT mark it as a penalty).
// - 82' Manolas: header from Ünder's cross after a corner (ESPN commentary
//   and report).
// Uncertain:
// - 6' Džeko: De Rossi's pass (ESPN report only).
// - 82' Ünder's assist: ESPN only (commentary and report).
// - Full names: ESPN and TNT use initials; these are the players' usual
//   names.

import type { Match } from "../types";

export const rome2018: Match = {
  id: "2018-04-10-ucl-qf-rom-bar",
  competitionId: "ucl",
  competition: "UEFA Champions League — Quarter-final, second leg",
  date: "2018-04-10",
  venue: "Stadio Olimpico, Rome",
  // UEFA: "the joint-second biggest comeback in Champions League history".
  // Approved by the user.
  hint: "Manolas's header completes Roma's historic comeback.",
  // difficulty-rater, approved by the user 2026-12-26 (medium).
  difficultyRating: { fame: 2, score: 1, scorers: 2 },
  homeTeam: {
    id: "rom",
    name: "Roma",
    colors: { primary: "#8e1f2f", secondary: "#f0bc42" },
    players: [
      { id: "alisson", name: "Alisson", number: 1 },
      { id: "manolas", name: "Kostas Manolas", number: 44 },
      { id: "juan-jesus", name: "Juan Jesus", number: 5 },
      { id: "fazio", name: "Federico Fazio", number: 20 },
      { id: "florenzi", name: "Alessandro Florenzi", number: 24 },
      { id: "nainggolan", name: "Radja Nainggolan", number: 4 },
      { id: "strootman", name: "Kevin Strootman", number: 6 },
      { id: "de-rossi", name: "Daniele De Rossi", number: 16 },
      { id: "kolarov", name: "Aleksandar Kolarov", number: 11 },
      { id: "dzeko", name: "Edin Džeko", number: 9 },
      { id: "schick", name: "Patrik Schick", number: 14 },
      { id: "under", name: "Cengiz Ünder", number: 17, sub: true },
      { id: "el-shaarawy", name: "Stephan El Shaarawy", number: 92, sub: true },
      { id: "gerson", name: "Gerson", number: 30, sub: true },
      { id: "pellegrini", name: "Lorenzo Pellegrini", number: 7, sub: true },
      { id: "bruno-peres", name: "Bruno Peres", number: 25, sub: true },
      { id: "skorupski", name: "Łukasz Skorupski", number: 28, sub: true },
      { id: "gonalons", name: "Maxime Gonalons", number: 21, sub: true },
    ],
  },
  awayTeam: {
    id: "bar",
    name: "Barcelona",
    colors: { primary: "#a50044", secondary: "#004d98" },
    players: [
      { id: "ter-stegen", name: "Marc-André ter Stegen", number: 1 },
      { id: "semedo", name: "Nélson Semedo", number: 2 },
      { id: "pique", name: "Gerard Piqué", number: 3 },
      { id: "umtiti", name: "Samuel Umtiti", number: 23 },
      { id: "alba", name: "Jordi Alba", number: 18 },
      { id: "s-roberto", name: "Sergi Roberto", number: 20 },
      { id: "busquets", name: "Sergio Busquets", number: 5 },
      { id: "rakitic", name: "Ivan Rakitić", number: 4 },
      { id: "iniesta", name: "Andrés Iniesta", number: 8 },
      { id: "l-suarez", name: "Luis Suárez", number: 9 },
      { id: "messi", name: "Lionel Messi", number: 10 },
      { id: "gomes", name: "André Gomes", number: 21, sub: true },
      { id: "alcacer", name: "Paco Alcácer", number: 17, sub: true },
      { id: "dembele", name: "Ousmane Dembélé", number: 11, sub: true },
      { id: "vermaelen", name: "Thomas Vermaelen", number: 25, sub: true },
      { id: "cillessen", name: "Jasper Cillessen", number: 13, sub: true },
      { id: "paulinho", name: "Paulinho", number: 15, sub: true },
      { id: "d-suarez", name: "Denis Suárez", number: 6, sub: true },
    ],
  },
  finalScore: { home: 3, away: 0 },
  events: [
    // De Rossi's pass (ESPN report).
    { type: "goal", team: "home", minute: 6, extra: 0, scorer: "dzeko", assist: "de-rossi", ownGoal: false },
    // Penalty after Piqué fouled Džeko (ESPN report).
    { type: "goal", team: "home", minute: 58, extra: 0, scorer: "de-rossi", assist: null, ownGoal: false, kind: "penalty" },
    // Header from Ünder's cross after a corner (ESPN).
    { type: "goal", team: "home", minute: 82, extra: 0, scorer: "manolas", assist: "under", ownGoal: false },
  ],
};
