// 2026 FIFA World Cup, round of 32: Belgium 3–2 Senegal, after extra time.
// TNT Sports: "one of the greatest comeback wins in World Cup history";
// Wikipedia: Tielemans' winning penalty "was reported as the latest goal
// scored in FIFA World Cup history".
//
// Checked against Wikipedia "2026 FIFA World Cup round of 32" (line-up box
// quoted) and TNT Sports (mtc1579497): both agree on both starting XIs,
// shirt numbers, the used substitutes, extra time (no shootout) and the
// scorers.
// - 25' Diarra: after Ismaïla Sarr's header came back off the post
//   (Wikipedia): no assist.
// - 120+5' Tielemans: penalty (Wikipedia, TNT).
// Uncertain:
// - Assists for Sarr (Niakhaté's long pass), Lukaku (Meunier's cross) and
//   Tielemans' 89' header (Trossard's cross): Wikipedia only.
// - The penalty: 120+5' (Wikipedia's box, TNT's line-up page) or 120+2'
//   (TNT's commentary); Wikipedia: "timed at 124 minutes and 44 seconds".
// - Unused substitutes: TNT only, with initials; full names where certain,
//   the rest as printed.
// - Belgium's and Senegal's colours are new to the game (red/black,
//   white/green).

import type { Match } from "../types";

export const seattle2026: Match = {
  id: "2026-07-01-wc-r32-bel-sen",
  competitionId: "wc",
  competition: "FIFA World Cup — Round of 32",
  date: "2026-07-01",
  venue: "Lumen Field, Seattle",
  // Wikipedia: "reported as the latest goal scored in FIFA World Cup
  // history". Approved by the user.
  hint: "The latest goal ever scored at a World Cup.",
  // difficulty-rater, approved by the user 2026-12-24 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "bel",
    name: "Belgium",
    colors: { primary: "#e30613", secondary: "#000000" },
    players: [
      { id: "courtois", name: "Thibaut Courtois", number: 1 },
      { id: "castagne", name: "Timothy Castagne", number: 21 },
      { id: "mechele", name: "Brandon Mechele", number: 4 },
      { id: "theate", name: "Arthur Theate", number: 3 },
      { id: "de-cuyper", name: "Maxim De Cuyper", number: 5 },
      { id: "vanaken", name: "Hans Vanaken", number: 20 },
      { id: "tielemans", name: "Youri Tielemans", number: 8 },
      { id: "trossard", name: "Leandro Trossard", number: 10 },
      { id: "de-bruyne", name: "Kevin De Bruyne", number: 7 },
      { id: "doku", name: "Jérémy Doku", number: 11 },
      { id: "de-ketelaere", name: "Charles De Ketelaere", number: 17 },
      { id: "lukaku", name: "Romelu Lukaku", number: 9, sub: true },
      { id: "lukebakio", name: "Dodi Lukébakio", number: 14, sub: true },
      { id: "raskin", name: "Nicolas Raskin", number: 23, sub: true },
      { id: "moreira", name: "Diego Moreira", number: 19, sub: true },
      { id: "meunier", name: "Thomas Meunier", number: 15, sub: true },
      { id: "onana", name: "Amadou Onana", number: 24, sub: true },
      { id: "witsel", name: "Axel Witsel", number: 6, sub: true },
      { id: "lammens", name: "Senne Lammens", number: 12, sub: true },
      { id: "penders", name: "Mike Penders", number: 13, sub: true },
      { id: "de-winter", name: "Koni De Winter", number: 16, sub: true },
      { id: "seys", name: "Joaquin Seys", number: 18, sub: true },
      { id: "saelemaekers", name: "Alexis Saelemaekers", number: 22, sub: true },
      { id: "ngoy", name: "N. Ngoy", number: 25, sub: true },
      { id: "fernandez-pardo", name: "Matías Fernández-Pardo", number: 26, sub: true },
    ],
  },
  awayTeam: {
    id: "sen",
    name: "Senegal",
    colors: { primary: "#ffffff", secondary: "#00853f" },
    players: [
      { id: "diaw", name: "Mory Diaw", number: 23 },
      { id: "diatta", name: "Krépin Diatta", number: 15 },
      { id: "ciss", name: "Pathé Ciss", number: 6 },
      { id: "niakhate", name: "Moussa Niakhaté", number: 19 },
      { id: "jakobs", name: "Ismail Jakobs", number: 14 },
      { id: "diarra", name: "Habib Diarra", number: 21 },
      { id: "i-gueye", name: "Idrissa Gueye", number: 5 },
      { id: "p-gueye", name: "Pape Gueye", number: 26 },
      { id: "i-ndiaye", name: "Iliman Ndiaye", number: 13 },
      { id: "i-sarr", name: "Ismaïla Sarr", number: 18 },
      { id: "mane", name: "Sadio Mané", number: 10 },
      { id: "camara", name: "Lamine Camara", number: 8, sub: true },
      { id: "pm-sarr", name: "Pape Matar Sarr", number: 17, sub: true },
      { id: "mbaye", name: "Ibrahim Mbaye", number: 20, sub: true },
      { id: "jackson", name: "Nicolas Jackson", number: 11, sub: true },
      { id: "em-diouf", name: "El Hadji Malick Diouf", number: 25, sub: true },
      { id: "b-ndiaye", name: "Bara Sapoko Ndiaye", number: 22, sub: true },
      { id: "y-diouf", name: "Yehvann Diouf", number: 1, sub: true },
      { id: "m-sarr", name: "M. Sarr", number: 2, sub: true },
      { id: "koulibaly", name: "Kalidou Koulibaly", number: 3, sub: true },
      { id: "seck", name: "Abdoulaye Seck", number: 4, sub: true },
      { id: "diao", name: "Assane Diao", number: 7, sub: true },
      { id: "dieng", name: "Bamba Dieng", number: 9, sub: true },
      { id: "c-ndiaye", name: "C. Ndiaye", number: 12, sub: true },
      { id: "mendy", name: "A. Mendy", number: 24, sub: true },
    ],
  },
  finalScore: { home: 3, away: 2 },
  extraTime: true,
  events: [
    // After Sarr's header came back off the post (Wikipedia).
    { type: "goal", team: "away", minute: 25, extra: 0, scorer: "diarra", assist: null, ownGoal: false },
    // Niakhaté's long pass (Wikipedia).
    { type: "goal", team: "away", minute: 51, extra: 0, scorer: "i-sarr", assist: "niakhate", ownGoal: false },
    // Meunier's cross (Wikipedia).
    { type: "goal", team: "home", minute: 86, extra: 0, scorer: "lukaku", assist: "meunier", ownGoal: false },
    // Trossard's cross (Wikipedia).
    { type: "goal", team: "home", minute: 89, extra: 0, scorer: "tielemans", assist: "trossard", ownGoal: false },
    { type: "goal", team: "home", minute: 120, extra: 5, scorer: "tielemans", assist: null, ownGoal: false, kind: "penalty" },
  ],
};
