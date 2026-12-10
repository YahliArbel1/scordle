// 2024–25 UEFA Nations League, League A Group 2: France 0–0 Israel,
// 14 November 2024, Stade de France, Saint-Denis.
//
// Sources:
// - English Wikipedia "2024–25 UEFA Nations League A" (date, venue, score,
//   referee Tobias Stieler, attendance 16,611).
// - ESPN line-ups page (gameId 698989): starting XI and full bench with
//   numbers, substitutions, score.
// - Football Italia match page: starting XI and full bench with numbers and
//   full names (same players as ESPN).
// - Maxifoot, in French: the same 11 French and 12 Israeli substitutes by name.
// - Sport1 (Maariv), in Hebrew: starting XI and the substitutes who came on,
//   with numbers; score, attendance.
// - Walla Sport, in Hebrew: starting XI, the substitutes who came on, score.
//
// Uncertain:
// - Guendouzi 19 and Koné 8: ESPN only. Football Italia gives 6 and 13, which
//   it also gives to Camavinga and Kanté, so those can't be right.
// - Olise 7: ESPN, Sport1 and Maxifoot; Football Italia gives 11, which it
//   also gives to Coman.
// - Name spellings: as in the other match files. ESPN writes "Yehezkal",
//   "Hazizia" and "Mashpati"; Football Italia writes "Jehezkel", "Haziza" and
//   "Mishpati" (used), but "Shon Goldberg", "Mohammed Abu Fani" and "Ethane
//   Azoulay" (Sean, Mohammad and Ethan used, as in budapest-2024-bel.ts).

import type { Match } from "../../types";

export const paris2024Isr: Match = {
  id: "2024-11-14-unl-group-fra-isr",
  pool: "daily",
  competitionId: "unl",
  competition: "UEFA Nations League — League A, Group 2",
  date: "2024-11-14",
  venue: "Stade de France, Saint-Denis",
  // Hint: Sport1: "החומה", SoFoot's name for Peretz; lowest crowd ever at the Stade
  // de France (Sport1, Walla, ESPN, Middle East Eye). Approved by the user.
  hint: "Daniel Peretz, 'the wall', before France's lowest-ever crowd at the Stade de France.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 2, score: 3, scorers: 1 },
  homeTeam: {
    id: "fra",
    name: "France",
    colors: { primary: "#002654", secondary: "#ffffff" },
    players: [
      { id: "maignan", name: "Mike Maignan", number: 16 },
      { id: "kounde", name: "Jules Koundé", number: 5 },
      { id: "konate", name: "Ibrahima Konaté", number: 15 },
      { id: "upamecano", name: "Dayot Upamecano", number: 4 },
      { id: "t-hernandez", name: "Théo Hernandez", number: 22 },
      { id: "kante", name: "N'Golo Kanté", number: 13 },
      { id: "camavinga", name: "Eduardo Camavinga", number: 6 },
      { id: "olise", name: "Michael Olise", number: 7 },
      { id: "zaire-emery", name: "Warren Zaïre-Emery", number: 18 },
      { id: "barcola", name: "Bradley Barcola", number: 20 },
      { id: "kolo-muani", name: "Randal Kolo Muani", number: 12 },
      { id: "samba", name: "Brice Samba", number: 1, sub: true },
      { id: "pavard", name: "Benjamin Pavard", number: 2, sub: true },
      { id: "kone", name: "Manu Koné", number: 8, sub: true },
      { id: "thuram", name: "Marcus Thuram", number: 9, sub: true },
      { id: "nkunku", name: "Christopher Nkunku", number: 10, sub: true },
      { id: "coman", name: "Kingsley Coman", number: 11, sub: true },
      { id: "rabiot", name: "Adrien Rabiot", number: 14, sub: true },
      { id: "saliba", name: "William Saliba", number: 17, sub: true },
      { id: "guendouzi", name: "Mattéo Guendouzi", number: 19, sub: true },
      { id: "clauss", name: "Jonathan Clauss", number: 21, sub: true },
      { id: "chevalier", name: "Lucas Chevalier", number: 23, sub: true },
    ],
  },
  awayTeam: {
    id: "isr",
    name: "Israel",
    colors: { primary: "#0038b8", secondary: "#ffffff" },
    players: [
      { id: "daniel-peretz", name: "Daniel Peretz", number: 1 },
      { id: "jehezkel", name: "Sagiv Jehezkel", number: 11 },
      { id: "nachmias", name: "Idan Nachmias", number: 5 },
      { id: "shlomo", name: "Raz Shlomo", number: 4 },
      { id: "goldberg", name: "Sean Goldberg", number: 3 },
      { id: "abada", name: "Liel Abada", number: 12 },
      { id: "abu-fani", name: "Mohammad Abu Fani", number: 16 },
      { id: "jaber", name: "Mahmoud Jaber", number: 22 },
      { id: "gloukh", name: "Oscar Gloukh", number: 15 },
      { id: "solomon", name: "Manor Solomon", number: 10 },
      { id: "turgeman", name: "Dor Turgeman", number: 19 },
      { id: "dasa", name: "Eli Dasa", number: 2, sub: true },
      { id: "gandelman", name: "Omri Gandelman", number: 6, sub: true },
      { id: "shua", name: "Yarden Shua", number: 7, sub: true },
      { id: "dor-peretz", name: "Dor Peretz", number: 8, sub: true },
      { id: "saba", name: "Dia Saba", number: 9, sub: true },
      { id: "khalaili", name: "Anan Khalaili", number: 13, sub: true },
      { id: "haziza", name: "Dolev Haziza", number: 14, sub: true },
      { id: "biton", name: "Dan Biton", number: 17, sub: true },
      { id: "mishpati", name: "Roi Mishpati", number: 18, sub: true },
      { id: "azoulay", name: "Ethan Azoulay", number: 20, sub: true },
      { id: "david", name: "Dean David", number: 21, sub: true },
      { id: "gerafi", name: "Yoav Gerafi", number: 23, sub: true },
    ],
  },
  finalScore: { home: 0, away: 0 },
  events: [],
};
