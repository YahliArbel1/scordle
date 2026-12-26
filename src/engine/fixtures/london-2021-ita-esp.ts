// UEFA Euro 2020 semi-final: Italy 1–1 Spain, after extra time; Italy won
// 4–2 on penalties. ESPN: Italy reached the final "after keeping their nerve
// from the penalty spot".
//
// Checked against Wikipedia "UEFA Euro 2020 knockout stage" (line-up box and
// penalty box quoted) and ESPN (gameId 560296, line-ups, commentary and
// report): both agree on both starting XIs, shirt numbers, the used
// substitutes, the goals, extra time and the shootout.
// - 60' Chiesa: a counter-attack that began with Donnarumma (ESPN); no
//   assist named.
// Uncertain:
// - Olmo's assist for Morata (a one-two): ESPN's report only.
// - Unused substitutes: ESPN only, with initials; full names are the
//   players' usual names.

import type { Match } from "../types";

export const london2021ItaEsp: Match = {
  id: "2021-07-06-euro-sf-ita-esp",
  competitionId: "euro",
  competition: "UEFA European Championship — Semi-final",
  date: "2021-07-06",
  venue: "Wembley Stadium, London",
  // ESPN: Italy "avenged" their 2008 and 2012 defeats to Spain. Approved by
  // the user.
  hint: "Italy get revenge on Spain at Wembley.",
  // difficulty-rater, approved by the user 2026-12-26 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "ita",
    name: "Italy",
    colors: { primary: "#0064aa", secondary: "#ffffff" },
    players: [
      { id: "donnarumma", name: "Gianluigi Donnarumma", number: 21 },
      { id: "di-lorenzo", name: "Giovanni Di Lorenzo", number: 2 },
      { id: "bonucci", name: "Leonardo Bonucci", number: 19 },
      { id: "chiellini", name: "Giorgio Chiellini", number: 3 },
      { id: "emerson", name: "Emerson Palmieri", number: 13 },
      { id: "barella", name: "Nicolò Barella", number: 18 },
      { id: "jorginho", name: "Jorginho", number: 8 },
      { id: "verratti", name: "Marco Verratti", number: 6 },
      { id: "chiesa", name: "Federico Chiesa", number: 14 },
      { id: "insigne", name: "Lorenzo Insigne", number: 10 },
      { id: "immobile", name: "Ciro Immobile", number: 17 },
      { id: "berardi", name: "Domenico Berardi", number: 11, sub: true },
      { id: "toloi", name: "Rafael Tolói", number: 25, sub: true },
      { id: "pessina", name: "Matteo Pessina", number: 12, sub: true },
      { id: "locatelli", name: "Manuel Locatelli", number: 5, sub: true },
      { id: "belotti", name: "Andrea Belotti", number: 9, sub: true },
      { id: "bernardeschi", name: "Federico Bernardeschi", number: 20, sub: true },
      { id: "meret", name: "Alex Meret", number: 26, sub: true },
      { id: "florenzi", name: "Alessandro Florenzi", number: 24, sub: true },
      { id: "sirigu", name: "Salvatore Sirigu", number: 1, sub: true },
      { id: "bastoni", name: "Alessandro Bastoni", number: 23, sub: true },
      { id: "acerbi", name: "Francesco Acerbi", number: 15, sub: true },
      { id: "cristante", name: "Bryan Cristante", number: 16, sub: true },
    ],
  },
  awayTeam: {
    id: "esp",
    name: "Spain",
    colors: { primary: "#c60b1e", secondary: "#1d2c5e" },
    players: [
      { id: "simon", name: "Unai Simón", number: 23 },
      { id: "azpilicueta", name: "César Azpilicueta", number: 2 },
      { id: "e-garcia", name: "Eric García", number: 12 },
      { id: "laporte", name: "Aymeric Laporte", number: 24 },
      { id: "alba", name: "Jordi Alba", number: 18 },
      { id: "busquets", name: "Sergio Busquets", number: 5 },
      { id: "koke", name: "Koke", number: 8 },
      { id: "pedri", name: "Pedri", number: 26 },
      { id: "f-torres", name: "Ferran Torres", number: 11 },
      { id: "olmo", name: "Dani Olmo", number: 19 },
      { id: "oyarzabal", name: "Mikel Oyarzabal", number: 21 },
      { id: "morata", name: "Álvaro Morata", number: 7, sub: true },
      { id: "gerard-moreno", name: "Gerard Moreno", number: 9, sub: true },
      { id: "rodri", name: "Rodri", number: 16, sub: true },
      { id: "m-llorente", name: "Marcos Llorente", number: 6, sub: true },
      { id: "thiago", name: "Thiago Alcântara", number: 10, sub: true },
      { id: "p-torres", name: "Pau Torres", number: 4, sub: true },
      { id: "r-sanchez", name: "Robert Sánchez", number: 13, sub: true },
      { id: "ruiz", name: "Fabián Ruiz", number: 17, sub: true },
      { id: "traore", name: "Adama Traoré", number: 20, sub: true },
      { id: "d-llorente", name: "Diego Llorente", number: 3, sub: true },
      { id: "de-gea", name: "David de Gea", number: 1, sub: true },
      { id: "gaya", name: "José Gayà", number: 14, sub: true },
    ],
  },
  finalScore: { home: 1, away: 1 },
  extraTime: true,
  // Shootout: Wikipedia's penalty box and ESPN ("Italy kicked first":
  // Locatelli's kick opened it in ESPN's line-ups and commentary). Locatelli
  // and Morata: "missed" in Wikipedia, saved in ESPN ("saved by Simon",
  // "thwarted by Donnarumma"); Olmo's went over the bar (ESPN).
  penalties: {
    home: 4,
    away: 2,
    kicks: [
      { team: "home", taker: "locatelli", result: "saved" },
      { team: "away", taker: "olmo", result: "missed" },
      { team: "home", taker: "belotti", result: "scored" },
      { team: "away", taker: "gerard-moreno", result: "scored" },
      { team: "home", taker: "bonucci", result: "scored" },
      { team: "away", taker: "thiago", result: "scored" },
      { team: "home", taker: "bernardeschi", result: "scored" },
      { team: "away", taker: "morata", result: "saved" },
      { team: "home", taker: "jorginho", result: "scored" },
    ],
  },
  events: [
    { type: "goal", team: "home", minute: 60, extra: 0, scorer: "chiesa", assist: null, ownGoal: false },
    // A one-two with Olmo (ESPN).
    { type: "goal", team: "away", minute: 80, extra: 0, scorer: "morata", assist: "olmo", ownGoal: false },
  ],
};
