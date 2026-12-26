// 2024 UEFA Europa League final: Atalanta 3–0 Bayer Leverkusen. Wikipedia:
// Atalanta's "first European trophy", Leverkusen "had been unbeaten in 51
// matches across all competitions in the season", and Lookman was "the
// first hat-trick scorer in a Europa League final". ESPN (Reuters): the win
// ended "the German champions' remarkable unbeaten streak".
//
// Checked against Wikipedia ("2024 UEFA Europa League final", line-up boxes
// quoted), ESPN (gameId 702426, line-ups and report) and UEFA's match
// report: they agree on both starting XIs, shirt numbers, the benches, the
// substitutes used and the goals.
// - 12' Lookman: Zappacosta's angled ball (UEFA; ESPN describes the move).
// - 26' Lookman: "needed no assistance" (UEFA).
// - 75' Lookman: Scamacca played him in (UEFA).
// Uncertain:
// - Assists: UEFA only (Wikipedia and ESPN name none).

import type { Match } from "../types";

export const dublin2024: Match = {
  id: "2024-05-22-uel-final-ata-lev",
  competitionId: "uel",
  competition: "UEFA Europa League — Final",
  date: "2024-05-22",
  venue: "Aviva Stadium, Dublin",
  // Wikipedia: Leverkusen "had been unbeaten in 51 matches". Approved by the
  // user.
  hint: "Lookman ends Leverkusen's unbeaten season.",
  // difficulty-rater, approved by the user 2026-12-26 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "ata",
    name: "Atalanta",
    colors: { primary: "#1e71b8", secondary: "#000000" },
    players: [
      { id: "musso", name: "Juan Musso", number: 1 },
      { id: "djimsiti", name: "Berat Djimsiti", number: 19 },
      { id: "hien", name: "Isak Hien", number: 4 },
      { id: "kolasinac", name: "Sead Kolašinac", number: 23 },
      { id: "zappacosta", name: "Davide Zappacosta", number: 77 },
      { id: "ederson", name: "Éderson", number: 13 },
      { id: "koopmeiners", name: "Teun Koopmeiners", number: 7 },
      { id: "ruggeri", name: "Matteo Ruggeri", number: 22 },
      { id: "de-ketelaere", name: "Charles De Ketelaere", number: 17 },
      { id: "scamacca", name: "Gianluca Scamacca", number: 90 },
      { id: "lookman", name: "Ademola Lookman", number: 11 },
      { id: "scalvini", name: "Giorgio Scalvini", number: 42, sub: true },
      { id: "pasalic", name: "Mario Pašalić", number: 8, sub: true },
      { id: "hateboer", name: "Hans Hateboer", number: 33, sub: true },
      { id: "toure", name: "El Bilal Touré", number: 10, sub: true },
      { id: "toloi", name: "Rafael Tolói", number: 2, sub: true },
      { id: "carnesecchi", name: "Marco Carnesecchi", number: 29, sub: true },
      { id: "rossi", name: "Francesco Rossi", number: 31, sub: true },
      { id: "holm", name: "Emil Holm", number: 3, sub: true },
      { id: "de-roon", name: "Marten de Roon", number: 15, sub: true },
      { id: "bakker", name: "Mitchel Bakker", number: 20, sub: true },
      { id: "adopo", name: "Michel Ndary Adopo", number: 25, sub: true },
      { id: "miranchuk", name: "Aleksei Miranchuk", number: 59, sub: true },
    ],
  },
  awayTeam: {
    id: "lev",
    name: "Bayer Leverkusen",
    colors: { primary: "#e32221", secondary: "#000000" },
    players: [
      { id: "kovar", name: "Matěj Kovář", number: 17 },
      { id: "stanisic", name: "Josip Stanišić", number: 2 },
      { id: "tah", name: "Jonathan Tah", number: 4 },
      { id: "tapsoba", name: "Edmond Tapsoba", number: 12 },
      { id: "frimpong", name: "Jeremie Frimpong", number: 30 },
      { id: "xhaka", name: "Granit Xhaka", number: 34 },
      { id: "palacios", name: "Exequiel Palacios", number: 25 },
      { id: "hincapie", name: "Piero Hincapié", number: 3 },
      { id: "wirtz", name: "Florian Wirtz", number: 10 },
      { id: "grimaldo", name: "Álex Grimaldo", number: 20 },
      { id: "adli", name: "Amine Adli", number: 21 },
      { id: "boniface", name: "Victor Boniface", number: 22, sub: true },
      { id: "andrich", name: "Robert Andrich", number: 8, sub: true },
      { id: "hlozek", name: "Adam Hložek", number: 23, sub: true },
      { id: "schick", name: "Patrik Schick", number: 14, sub: true },
      { id: "tella", name: "Nathan Tella", number: 19, sub: true },
      { id: "hradecky", name: "Lukas Hradecky", number: 1, sub: true },
      { id: "lomb", name: "Niklas Lomb", number: 36, sub: true },
      { id: "kossounou", name: "Odilon Kossounou", number: 6, sub: true },
      { id: "arthur", name: "Arthur", number: 13, sub: true },
      { id: "hofmann", name: "Jonas Hofmann", number: 7, sub: true },
      { id: "puerta", name: "Gustavo Puerta", number: 32, sub: true },
      { id: "iglesias", name: "Borja Iglesias", number: 9, sub: true },
    ],
  },
  finalScore: { home: 3, away: 0 },
  events: [
    // Zappacosta's angled ball (UEFA).
    { type: "goal", team: "home", minute: 12, extra: 0, scorer: "lookman", assist: "zappacosta", ownGoal: false },
    // "Needed no assistance" (UEFA).
    { type: "goal", team: "home", minute: 26, extra: 0, scorer: "lookman", assist: null, ownGoal: false },
    // Scamacca played him in (UEFA).
    { type: "goal", team: "home", minute: 75, extra: 0, scorer: "lookman", assist: "scamacca", ownGoal: false },
  ],
};
