// 2024–25 UEFA Champions League, semi-final second leg: Inter Milan 4–3
// Barcelona, after extra time (7–6 on aggregate). ESPN: "a rip-roaring 7-6
// aggregate victory in a semifinal for the ages", with Acerbi's "stunning
// equalizer deep in added time"; TNT Sports calls it an "Inter Milan v
// Barcelona classic".
//
// Wikipedia ("2024–25 UEFA Champions League knockout phase") has the
// scorers but no line-ups, so the line-ups are checked against ESPN (gameId
// 733619, line-ups, report and commentary) and TNT Sports (live-lineup and
// commentary pages): both agree on both starting XIs, shirt numbers, the
// full benches, the substitutes used, the goals and extra time (3–3 after
// 90 minutes).
// - 45+1' Çalhanoğlu: penalty after Cubarsí fouled Lautaro (TNT; Wikipedia,
//   ESPN mark it as a penalty).
// - 90+3' Acerbi: Dumfries's cross (ESPN report, TNT).
// - 87' Raphinha: from close range (ESPN, TNT); no assist named.
// - 99' Frattesi: Taremi set him up (TNT, confirmed by the user; ESPN's
//   report says Thuram "played the ball into the area for Frattesi").
// Uncertain:
// - 21' Lautaro: Dumfries's pass (TNT only).
// - 54' García and 60' Olmo: Gerard Martín's crosses (TNT only).
// - Full names: ESPN and TNT use initials for some players; these are the
//   players' usual names.

import type { Match } from "../types";

export const milan2025: Match = {
  id: "2025-05-06-ucl-sf-int-bar",
  competitionId: "ucl",
  competition: "UEFA Champions League — Semi-final, second leg",
  date: "2025-05-06",
  venue: "San Siro, Milan",
  // TNT: "classic"; ESPN: 7-6 on aggregate, Acerbi's equaliser "deep in added
  // time". Approved by the user.
  hint: "A high-scoring semi-final classic, kept alive by Acerbi's late goal.",
  // difficulty-rater, approved by the user 2026-12-26 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  extraTime: true,
  homeTeam: {
    id: "int",
    name: "Inter Milan",
    colors: { primary: "#0068a8", secondary: "#000000" },
    players: [
      { id: "sommer", name: "Yann Sommer", number: 1 },
      { id: "acerbi", name: "Francesco Acerbi", number: 15 },
      { id: "bisseck", name: "Yann Bisseck", number: 31 },
      { id: "bastoni", name: "Alessandro Bastoni", number: 95 },
      { id: "dumfries", name: "Denzel Dumfries", number: 2 },
      { id: "calhanoglu", name: "Hakan Çalhanoğlu", number: 20 },
      { id: "mkhitaryan", name: "Henrikh Mkhitaryan", number: 22 },
      { id: "barella", name: "Nicolò Barella", number: 23 },
      { id: "dimarco", name: "Federico Dimarco", number: 32 },
      { id: "thuram", name: "Marcus Thuram", number: 9 },
      { id: "lautaro", name: "Lautaro Martínez", number: 10 },
      { id: "carlos-augusto", name: "Carlos Augusto", number: 30, sub: true },
      { id: "darmian", name: "Matteo Darmian", number: 36, sub: true },
      { id: "taremi", name: "Mehdi Taremi", number: 99, sub: true },
      { id: "frattesi", name: "Davide Frattesi", number: 16, sub: true },
      { id: "zielinski", name: "Piotr Zieliński", number: 7, sub: true },
      { id: "de-vrij", name: "Stefan de Vrij", number: 6, sub: true },
      { id: "arnautovic", name: "Marko Arnautović", number: 8, sub: true },
      { id: "di-gennaro", name: "Raffaele Di Gennaro", number: 12, sub: true },
      { id: "j-martinez", name: "Josep Martínez", number: 13, sub: true },
      { id: "asllani", name: "Kristjan Asllani", number: 21, sub: true },
      { id: "re-cecconi", name: "Gabriele Re Cecconi", number: 56, sub: true },
      { id: "zalewski", name: "Nicola Zalewski", number: 59, sub: true },
    ],
  },
  awayTeam: {
    id: "bar",
    name: "Barcelona",
    colors: { primary: "#a50044", secondary: "#004d98" },
    players: [
      { id: "szczesny", name: "Wojciech Szczęsny", number: 25 },
      { id: "cubarsi", name: "Pau Cubarsí", number: 2 },
      { id: "i-martinez", name: "Íñigo Martínez", number: 5 },
      { id: "e-garcia", name: "Eric García", number: 24 },
      { id: "g-martin", name: "Gerard Martín", number: 35 },
      { id: "pedri", name: "Pedri", number: 8 },
      { id: "de-jong", name: "Frenkie de Jong", number: 21 },
      { id: "olmo", name: "Dani Olmo", number: 20 },
      { id: "f-torres", name: "Ferran Torres", number: 7 },
      { id: "raphinha", name: "Raphinha", number: 11 },
      { id: "yamal", name: "Lamine Yamal", number: 19 },
      { id: "araujo", name: "Ronald Araújo", number: 4, sub: true },
      { id: "f-lopez", name: "Fermín López", number: 16, sub: true },
      { id: "lewandowski", name: "Robert Lewandowski", number: 9, sub: true },
      { id: "fort", name: "Héctor Fort", number: 32, sub: true },
      { id: "gavi", name: "Gavi", number: 6, sub: true },
      { id: "pau-victor", name: "Pau Víctor", number: 18, sub: true },
      { id: "ansu-fati", name: "Ansu Fati", number: 10, sub: true },
      { id: "pena", name: "Iñaki Peña", number: 13, sub: true },
      { id: "christensen", name: "Andreas Christensen", number: 15, sub: true },
      { id: "astralaga", name: "Ander Astralaga", number: 26, sub: true },
      { id: "farre", name: "Landry Farré", number: 44, sub: true },
      { id: "darvich", name: "Noah Darvich", number: 45, sub: true },
    ],
  },
  finalScore: { home: 4, away: 3 },
  events: [
    // Dumfries's pass (TNT).
    { type: "goal", team: "home", minute: 21, extra: 0, scorer: "lautaro", assist: "dumfries", ownGoal: false },
    // Penalty after Cubarsí fouled Lautaro (TNT).
    { type: "goal", team: "home", minute: 45, extra: 1, scorer: "calhanoglu", assist: null, ownGoal: false, kind: "penalty" },
    // Gerard Martín's cross (TNT).
    { type: "goal", team: "away", minute: 54, extra: 0, scorer: "e-garcia", assist: "g-martin", ownGoal: false },
    // Header from Gerard Martín's cross (TNT).
    { type: "goal", team: "away", minute: 60, extra: 0, scorer: "olmo", assist: "g-martin", ownGoal: false },
    { type: "goal", team: "away", minute: 87, extra: 0, scorer: "raphinha", assist: null, ownGoal: false },
    // Dumfries's cross (ESPN, TNT).
    { type: "goal", team: "home", minute: 90, extra: 3, scorer: "acerbi", assist: "dumfries", ownGoal: false },
    // Taremi set him up (TNT, the user).
    { type: "goal", team: "home", minute: 99, extra: 0, scorer: "frattesi", assist: "taremi", ownGoal: false },
  ],
};
