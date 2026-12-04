// 2019 UEFA Champions League, semi-final second leg: Ajax 2–3 Tottenham.
// Ajax led 2–0 at half-time; Lucas Moura scored three in the second half.
//
// Wikipedia "2018–19 UEFA Champions League knockout phase" has the scorers
// and minutes but no line-ups. Line-ups from ESPN (gameId 538698) and TNT
// Sports (line-up page): both agree on both starting XIs, both benches (7
// each) and shirt numbers. Both give initials, so first names are the
// players' usual names.
// Set-ups checked against ESPN's report, FIFA ("Spurs surge into final
// behind Moura hat-trick") and Sky Sports ("Lucas Moura's miracle in
// Amsterdam revisited"):
// - Tadić for Ziyech: ESPN, FIFA, Sky.
// - Alli for Moura's first: Sky ("Alli put Lucas through"), FIFA (Alli and
//   Moura combined), ESPN (Rose's ball to Alli, then it broke to Moura).
// - Moura's second: from the rebound after Onana saved Llorente's shot
//   (ESPN, Sky). No assist.
// - Alli for the winner: ESPN, FIFA, Sky (after Llorente's knockdown: ESPN,
//   Sky).
// - Schöne's corner for De Ligt: the user checked it (assist: Schöne); ESPN
//   and Sky say only "from a corner".
// No uncertain facts left.

import type { Match } from "../types";

export const amsterdam2019: Match = {
  id: "2019-05-08-ucl-sf-aja-tot",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Semi-final, second leg",
  date: "2019-05-08",
  venue: "Johan Cruyff Arena, Amsterdam",
  // Sky Sports: "Lucas Moura's miracle in Amsterdam". Approved by the user.
  hint: "Lucas Moura's miracle in Amsterdam.",
  // difficulty-rater, approved by the user 2026-12-05 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "aja",
    name: "Ajax",
    colors: { primary: "#d2122e", secondary: "#ffffff" },
    players: [
      { id: "onana", name: "André Onana", number: 24 },
      { id: "mazraoui", name: "Noussair Mazraoui", number: 12 },
      { id: "de-ligt", name: "Matthijs de Ligt", number: 4 },
      { id: "blind", name: "Daley Blind", number: 17 },
      { id: "tagliafico", name: "Nicolás Tagliafico", number: 31 },
      { id: "schone", name: "Lasse Schöne", number: 20 },
      { id: "f-de-jong", name: "Frenkie de Jong", number: 21 },
      { id: "ziyech", name: "Hakim Ziyech", number: 22 },
      { id: "van-de-beek", name: "Donny van de Beek", number: 6 },
      { id: "tadic", name: "Dušan Tadić", number: 10 },
      { id: "dolberg", name: "Kasper Dolberg", number: 25 },
      { id: "veltman", name: "Joël Veltman", number: 3, sub: true },
      { id: "sinkgraven", name: "Daley Sinkgraven", number: 8, sub: true },
      { id: "magallan", name: "Lisandro Magallán", number: 16, sub: true },
      { id: "huntelaar", name: "Klaas-Jan Huntelaar", number: 9, sub: true },
      { id: "varela", name: "Bruno Varela", number: 28, sub: true },
      { id: "de-wit", name: "Dani de Wit", number: 30, sub: true },
      { id: "l-traore", name: "Lassina Traoré", number: 23, sub: true },
    ],
  },
  awayTeam: {
    id: "tot",
    name: "Tottenham Hotspur",
    colors: { primary: "#ffffff", secondary: "#132257" },
    players: [
      { id: "lloris", name: "Hugo Lloris", number: 1 },
      { id: "trippier", name: "Kieran Trippier", number: 2 },
      { id: "alderweireld", name: "Toby Alderweireld", number: 4 },
      { id: "vertonghen", name: "Jan Vertonghen", number: 5 },
      { id: "rose", name: "Danny Rose", number: 3 },
      { id: "wanyama", name: "Victor Wanyama", number: 12 },
      { id: "sissoko", name: "Moussa Sissoko", number: 17 },
      { id: "eriksen", name: "Christian Eriksen", number: 23 },
      { id: "alli", name: "Dele Alli", number: 20 },
      { id: "son", name: "Son Heung-min", number: 7 },
      { id: "lucas-moura", name: "Lucas Moura", number: 27 },
      { id: "llorente", name: "Fernando Llorente", number: 18, sub: true },
      { id: "lamela", name: "Erik Lamela", number: 11, sub: true },
      { id: "davies", name: "Ben Davies", number: 33, sub: true },
      { id: "foyth", name: "Juan Foyth", number: 21, sub: true },
      { id: "skipp", name: "Oliver Skipp", number: 52, sub: true },
      { id: "gazzaniga", name: "Paulo Gazzaniga", number: 22, sub: true },
      { id: "dier", name: "Eric Dier", number: 15, sub: true },
    ],
  },
  finalScore: { home: 2, away: 3 },
  events: [
    // A header from Schöne's corner (ESPN, Sky: "from a corner"; the user).
    { type: "goal", team: "home", minute: 5, extra: 0, scorer: "de-ligt", assist: "schone", ownGoal: false },
    // Tadić's cut-back (ESPN, FIFA, Sky).
    { type: "goal", team: "home", minute: 35, extra: 0, scorer: "ziyech", assist: "tadic", ownGoal: false },
    // Alli put him through (Sky, FIFA, ESPN).
    { type: "goal", team: "away", minute: 55, extra: 0, scorer: "lucas-moura", assist: "alli", ownGoal: false },
    // The rebound after Onana saved Llorente's shot (ESPN, Sky).
    { type: "goal", team: "away", minute: 59, extra: 0, scorer: "lucas-moura", assist: null, ownGoal: false },
    // Alli's ball through after Llorente's knockdown (ESPN, FIFA, Sky).
    { type: "goal", team: "away", minute: 90, extra: 6, scorer: "lucas-moura", assist: "alli", ownGoal: false },
  ],
};
