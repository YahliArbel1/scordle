// 2023–24 UEFA Champions League, semi-final second leg: Real Madrid 2–1
// Bayern Munich (4–3 on aggregate). ESPN (Reuters): "Real Madrid showed they
// remain Europe's comeback kings", Joselu's late goals "rescued them from
// the brink of elimination", after "a calamitous error from Manuel Neuer".
// TNT Sports: "Super-sub Joselu inspires epic late comeback win".
//
// Wikipedia ("2023–24 UEFA Champions League knockout phase") has the
// scorers but no line-ups, so the line-ups are checked against ESPN (gameId
// 702057, line-ups, report and commentary) and TNT Sports (live-lineup page
// and match report): both agree on both starting XIs, shirt numbers, the
// full benches and the goals.
// - 88' Joselu: the rebound after Neuer failed to hold Vinícius's shot
//   (ESPN, TNT); no assist.
// - 90+1' Joselu: Rüdiger's cross (ESPN commentary and report, TNT).
// Uncertain:
// - 68' Davies: Kane's ball (TNT only).
// - Full names: ESPN and TNT use initials; these are the players' usual
//   names.

import type { Match } from "../types";

export const madrid2024: Match = {
  id: "2024-05-08-ucl-sf-rma-bay",
  competitionId: "ucl",
  competition: "UEFA Champions League — Semi-final, second leg",
  date: "2024-05-08",
  venue: "Santiago Bernabéu, Madrid",
  // TNT: "Super-sub Joselu", "epic late comeback". Approved by the user.
  hint: "Joselu comes off the bench to save Real Madrid at the end.",
  // difficulty-rater, approved by the user 2026-12-26 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 3 },
  homeTeam: {
    id: "rma",
    name: "Real Madrid",
    colors: { primary: "#ffffff", secondary: "#00529f" },
    players: [
      { id: "lunin", name: "Andriy Lunin", number: 13 },
      { id: "carvajal", name: "Dani Carvajal", number: 2 },
      { id: "nacho", name: "Nacho", number: 6 },
      { id: "rudiger", name: "Antonio Rüdiger", number: 22 },
      { id: "mendy", name: "Ferland Mendy", number: 23 },
      { id: "valverde", name: "Federico Valverde", number: 15 },
      { id: "tchouameni", name: "Aurélien Tchouaméni", number: 18 },
      { id: "kroos", name: "Toni Kroos", number: 8 },
      { id: "bellingham", name: "Jude Bellingham", number: 5 },
      { id: "rodrygo", name: "Rodrygo", number: 11 },
      { id: "vinicius", name: "Vinícius Júnior", number: 7 },
      { id: "modric", name: "Luka Modrić", number: 10, sub: true },
      { id: "camavinga", name: "Eduardo Camavinga", number: 12, sub: true },
      { id: "joselu", name: "Joselu", number: 14, sub: true },
      { id: "b-diaz", name: "Brahim Díaz", number: 21, sub: true },
      { id: "militao", name: "Éder Militão", number: 3, sub: true },
      { id: "courtois", name: "Thibaut Courtois", number: 1, sub: true },
      { id: "vazquez", name: "Lucas Vázquez", number: 17, sub: true },
      { id: "ceballos", name: "Dani Ceballos", number: 19, sub: true },
      { id: "f-garcia", name: "Fran García", number: 20, sub: true },
      { id: "guler", name: "Arda Güler", number: 24, sub: true },
      { id: "kepa", name: "Kepa Arrizabalaga", number: 25, sub: true },
    ],
  },
  awayTeam: {
    id: "bay",
    name: "Bayern Munich",
    colors: { primary: "#dc052d", secondary: "#ffffff" },
    players: [
      { id: "neuer", name: "Manuel Neuer", number: 1 },
      { id: "mazraoui", name: "Noussair Mazraoui", number: 40 },
      { id: "de-ligt", name: "Matthijs de Ligt", number: 4 },
      { id: "dier", name: "Eric Dier", number: 15 },
      { id: "laimer", name: "Konrad Laimer", number: 27 },
      { id: "kimmich", name: "Joshua Kimmich", number: 6 },
      { id: "pavlovic", name: "Aleksandar Pavlović", number: 45 },
      { id: "sane", name: "Leroy Sané", number: 10 },
      { id: "musiala", name: "Jamal Musiala", number: 42 },
      { id: "gnabry", name: "Serge Gnabry", number: 7 },
      { id: "kane", name: "Harry Kane", number: 9 },
      { id: "davies", name: "Alphonso Davies", number: 19, sub: true },
      { id: "kim", name: "Kim Min-jae", number: 3, sub: true },
      { id: "muller", name: "Thomas Müller", number: 25, sub: true },
      { id: "choupo-moting", name: "Eric Maxim Choupo-Moting", number: 13, sub: true },
      { id: "upamecano", name: "Dayot Upamecano", number: 2, sub: true },
      { id: "goretzka", name: "Leon Goretzka", number: 8, sub: true },
      { id: "zaragoza", name: "Bryan Zaragoza", number: 17, sub: true },
      { id: "peretz", name: "Daniel Peretz", number: 18, sub: true },
      { id: "ulreich", name: "Sven Ulreich", number: 26, sub: true },
      { id: "tel", name: "Mathys Tel", number: 39, sub: true },
    ],
  },
  finalScore: { home: 2, away: 1 },
  events: [
    // Kane's ball to the left (TNT).
    { type: "goal", team: "away", minute: 68, extra: 0, scorer: "davies", assist: "kane", ownGoal: false },
    // Rebound after Neuer failed to hold Vinícius's shot (ESPN, TNT).
    { type: "goal", team: "home", minute: 88, extra: 0, scorer: "joselu", assist: null, ownGoal: false },
    // Rüdiger's cross (ESPN, TNT).
    { type: "goal", team: "home", minute: 90, extra: 1, scorer: "joselu", assist: "rudiger", ownGoal: false },
  ],
};
