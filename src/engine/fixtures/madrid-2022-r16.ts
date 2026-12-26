// 2021–22 UEFA Champions League, round of 16 second leg: Real Madrid 3–1
// Paris Saint-Germain (3–2 on aggregate). ESPN: "Karim Benzema hat trick
// inspires Real Madrid comeback to knock PSG out of Champions League";
// Benzema "scored three goals after the break". TNT Sports: "Karim Benzema
// stuns Parisians with second half hat-trick".
//
// Wikipedia ("2021–22 UEFA Champions League knockout phase") has the
// scorers but no line-ups, so the line-ups are checked against ESPN (gameId
// 622990, line-ups, report and commentary) and TNT Sports (live-lineup page
// and match report): both agree on both starting XIs, shirt numbers, the
// full benches, the substitutes used and the goals.
// - 61' Benzema: after Donnarumma's error (ESPN, TNT), Vinícius pulled the
//   ball back for him (TNT).
// - 76' Benzema: Modrić's pass (ESPN commentary, TNT).
// - 78' Benzema: Marquinhos's tackle on Vinícius went straight to Benzema
//   (TNT); no assist.
// Uncertain:
// - 39' Mbappé: Neymar's pass (TNT only).
// - 61' Vinícius's assist: TNT only.
// - 76' or 77': TNT's report says 77'; ESPN, Wikipedia and TNT's line-up
//   page say 76'.
// - Full names: ESPN and TNT use initials; these are the players' usual
//   names.

import type { Match } from "../types";

export const madrid2022R16: Match = {
  id: "2022-03-09-ucl-r16-rma-psg",
  competitionId: "ucl",
  competition: "UEFA Champions League — Round of 16, second leg",
  date: "2022-03-09",
  venue: "Santiago Bernabéu, Madrid",
  // ESPN: Benzema "scored three goals after the break". Approved by the user.
  hint: "Benzema's big second half knocks out Messi, Neymar and Mbappé.",
  // difficulty-rater, approved by the user 2026-12-26 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 1 },
  homeTeam: {
    id: "rma",
    name: "Real Madrid",
    colors: { primary: "#ffffff", secondary: "#00529f" },
    players: [
      { id: "courtois", name: "Thibaut Courtois", number: 1 },
      { id: "carvajal", name: "Dani Carvajal", number: 2 },
      { id: "militao", name: "Éder Militão", number: 3 },
      { id: "alaba", name: "David Alaba", number: 4 },
      { id: "nacho", name: "Nacho", number: 6 },
      { id: "kroos", name: "Toni Kroos", number: 8 },
      { id: "modric", name: "Luka Modrić", number: 10 },
      { id: "valverde", name: "Federico Valverde", number: 15 },
      { id: "benzema", name: "Karim Benzema", number: 9 },
      { id: "asensio", name: "Marco Asensio", number: 11 },
      { id: "vinicius", name: "Vinícius Júnior", number: 20 },
      { id: "camavinga", name: "Eduardo Camavinga", number: 25, sub: true },
      { id: "rodrygo", name: "Rodrygo", number: 21, sub: true },
      { id: "vazquez", name: "Lucas Vázquez", number: 17, sub: true },
      { id: "vallejo", name: "Jesús Vallejo", number: 5, sub: true },
      { id: "hazard", name: "Eden Hazard", number: 7, sub: true },
      { id: "marcelo", name: "Marcelo", number: 12, sub: true },
      { id: "lunin", name: "Andriy Lunin", number: 13, sub: true },
      { id: "jovic", name: "Luka Jović", number: 16, sub: true },
      { id: "bale", name: "Gareth Bale", number: 18, sub: true },
      { id: "ceballos", name: "Dani Ceballos", number: 19, sub: true },
      { id: "isco", name: "Isco", number: 22, sub: true },
      { id: "m-diaz", name: "Mariano Díaz", number: 24, sub: true },
    ],
  },
  awayTeam: {
    id: "psg",
    name: "Paris Saint-Germain",
    colors: { primary: "#004170", secondary: "#da291c" },
    players: [
      { id: "donnarumma", name: "Gianluigi Donnarumma", number: 50 },
      { id: "hakimi", name: "Achraf Hakimi", number: 2 },
      { id: "kimpembe", name: "Presnel Kimpembe", number: 3 },
      { id: "marquinhos", name: "Marquinhos", number: 5 },
      { id: "n-mendes", name: "Nuno Mendes", number: 25 },
      { id: "verratti", name: "Marco Verratti", number: 6 },
      { id: "paredes", name: "Leandro Paredes", number: 8 },
      { id: "d-pereira", name: "Danilo Pereira", number: 15 },
      { id: "neymar", name: "Neymar", number: 10 },
      { id: "mbappe", name: "Kylian Mbappé", number: 7 },
      { id: "messi", name: "Lionel Messi", number: 30 },
      { id: "gueye", name: "Idrissa Gueye", number: 27, sub: true },
      { id: "di-maria", name: "Ángel Di María", number: 11, sub: true },
      { id: "draxler", name: "Julian Draxler", number: 23, sub: true },
      { id: "navas", name: "Keylor Navas", number: 1, sub: true },
      { id: "icardi", name: "Mauro Icardi", number: 9, sub: true },
      { id: "dagba", name: "Colin Dagba", number: 17, sub: true },
      { id: "wijnaldum", name: "Georginio Wijnaldum", number: 18, sub: true },
      { id: "diallo", name: "Abdou Diallo", number: 22, sub: true },
      { id: "kehrer", name: "Thilo Kehrer", number: 24, sub: true },
      { id: "dina-ebimbe", name: "Junior Dina Ebimbe", number: 28, sub: true },
      { id: "simons", name: "Xavi Simons", number: 34, sub: true },
      { id: "michut", name: "Edouard Michut", number: 38, sub: true },
    ],
  },
  finalScore: { home: 3, away: 1 },
  events: [
    // Neymar's pass (TNT).
    { type: "goal", team: "away", minute: 39, extra: 0, scorer: "mbappe", assist: "neymar", ownGoal: false },
    // After Donnarumma's error, Vinícius pulled it back (TNT).
    { type: "goal", team: "home", minute: 61, extra: 0, scorer: "benzema", assist: "vinicius", ownGoal: false },
    // Modrić's pass (ESPN, TNT).
    { type: "goal", team: "home", minute: 76, extra: 0, scorer: "benzema", assist: "modric", ownGoal: false },
    // Marquinhos's tackle went straight to Benzema (TNT).
    { type: "goal", team: "home", minute: 78, extra: 0, scorer: "benzema", assist: null, ownGoal: false },
  ],
};
