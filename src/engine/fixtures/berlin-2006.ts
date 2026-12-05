// 2006 FIFA World Cup final: Italy 1–1 France after extra time; Italy won
// 5–3 on penalties. Zidane was sent off in extra time.
//
// Checked against Wikipedia "2006 FIFA World Cup final" (the Details box and
// the match summary) and ESPN (gameId 191983, line-ups and scorers): both
// agree on both starting XIs, shirt numbers, the used substitutes and the
// goal minutes.
// Extra time and the shootout: Wikipedia ("aet", "penaltyscore=5–3";
// Trezeguet hit the crossbar) and ESPN ("Italy advances 5-3 on penalties";
// Trezeguet "saved").
// Set-ups also checked against Bleacher Report ("Remembering Zinedine
// Zidane's headbutt and the 2006 World Cup final"):
// - Zidane's penalty after Materazzi fouled Malouda: Wikipedia, Bleacher.
// - Pirlo's corner for Materazzi: Wikipedia, Bleacher.
// Uncertain:
// - Unused substitutes (9 Italy, 8 France): ESPN only; Wikipedia lists only
//   the players who came on. ESPN gives initials, so first names are the
//   players' usual names.

import type { Match } from "../types";

export const berlin2006: Match = {
  id: "2006-07-09-wc-final-ita-fra",
  pool: "daily",
  competitionId: "wc",
  competition: "FIFA World Cup — Final",
  date: "2006-07-09",
  venue: "Olympiastadion, Berlin",
  // Zidane was sent off for headbutting Materazzi (Wikipedia, Bleacher
  // Report). Approved by the user.
  hint: "Zidane's headbutt.",
  // difficulty-rater, approved by the user 2026-12-05 (easy).
  difficultyRating: { fame: 1, score: 2, scorers: 1 },
  homeTeam: {
    id: "ita",
    name: "Italy",
    colors: { primary: "#0064aa", secondary: "#ffffff" },
    players: [
      { id: "buffon", name: "Gianluigi Buffon", number: 1 },
      { id: "zambrotta", name: "Gianluca Zambrotta", number: 19 },
      { id: "cannavaro", name: "Fabio Cannavaro", number: 5 },
      { id: "materazzi", name: "Marco Materazzi", number: 23 },
      { id: "grosso", name: "Fabio Grosso", number: 3 },
      { id: "camoranesi", name: "Mauro Camoranesi", number: 16 },
      { id: "gattuso", name: "Gennaro Gattuso", number: 8 },
      { id: "pirlo", name: "Andrea Pirlo", number: 21 },
      { id: "perrotta", name: "Simone Perrotta", number: 20 },
      { id: "totti", name: "Francesco Totti", number: 10 },
      { id: "toni", name: "Luca Toni", number: 9 },
      { id: "de-rossi", name: "Daniele De Rossi", number: 4, sub: true },
      { id: "iaquinta", name: "Vincenzo Iaquinta", number: 15, sub: true },
      { id: "del-piero", name: "Alessandro Del Piero", number: 7, sub: true },
      { id: "amelia", name: "Marco Amelia", number: 14, sub: true },
      { id: "peruzzi", name: "Angelo Peruzzi", number: 12, sub: true },
      { id: "barzagli", name: "Andrea Barzagli", number: 6, sub: true },
      { id: "nesta", name: "Alessandro Nesta", number: 13, sub: true },
      { id: "oddo", name: "Massimo Oddo", number: 22, sub: true },
      { id: "zaccardo", name: "Cristian Zaccardo", number: 2, sub: true },
      { id: "barone", name: "Simone Barone", number: 17, sub: true },
      { id: "gilardino", name: "Alberto Gilardino", number: 11, sub: true },
      { id: "inzaghi", name: "Filippo Inzaghi", number: 18, sub: true },
    ],
  },
  awayTeam: {
    id: "fra",
    name: "France",
    colors: { primary: "#002654", secondary: "#ffffff" },
    players: [
      { id: "barthez", name: "Fabien Barthez", number: 16 },
      { id: "sagnol", name: "Willy Sagnol", number: 19 },
      { id: "thuram", name: "Lilian Thuram", number: 15 },
      { id: "gallas", name: "William Gallas", number: 5 },
      { id: "abidal", name: "Eric Abidal", number: 3 },
      { id: "vieira", name: "Patrick Vieira", number: 4 },
      { id: "makelele", name: "Claude Makélélé", number: 6 },
      { id: "ribery", name: "Franck Ribéry", number: 22 },
      { id: "zidane", name: "Zinedine Zidane", number: 10 },
      { id: "malouda", name: "Florent Malouda", number: 7 },
      { id: "henry", name: "Thierry Henry", number: 12 },
      { id: "diarra", name: "Alou Diarra", number: 18, sub: true },
      { id: "trezeguet", name: "David Trezeguet", number: 20, sub: true },
      { id: "wiltord", name: "Sylvain Wiltord", number: 11, sub: true },
      { id: "coupet", name: "Grégory Coupet", number: 23, sub: true },
      { id: "landreau", name: "Mickaël Landreau", number: 1, sub: true },
      { id: "boumsong", name: "Jean-Alain Boumsong", number: 2, sub: true },
      { id: "chimbonda", name: "Pascal Chimbonda", number: 21, sub: true },
      { id: "givet", name: "Gaël Givet", number: 17, sub: true },
      { id: "silvestre", name: "Mikaël Silvestre", number: 13, sub: true },
      { id: "dhorasoo", name: "Vikash Dhorasoo", number: 8, sub: true },
      { id: "govou", name: "Sidney Govou", number: 9, sub: true },
    ],
  },
  finalScore: { home: 1, away: 1 },
  // Shootout: Wikipedia ("penaltyscore=5–3") and ESPN ("Italy advances 5-3
  // on penalties").
  extraTime: true,
  // Kicks: Wikipedia's match box lists each team's kicks in order; Trezeguet
  // "hit the crossbar" (Wikipedia; FIFA.com, "Grosso strikes gold for
  // Italy"). ESPN's match page pairs the takers the same way (Pirlo-Wiltord,
  // Materazzi-Trezeguet, De Rossi-Abidal, Del Piero-Sagnol, then Grosso).
  // Italy kicked first: France took only four kicks, so Grosso's fifth
  // could only have ended it if Italy started.
  penalties: {
    home: 5,
    away: 3,
    kicks: [
      { team: "home", taker: "pirlo", result: "scored" },
      { team: "away", taker: "wiltord", result: "scored" },
      { team: "home", taker: "materazzi", result: "scored" },
      { team: "away", taker: "trezeguet", result: "missed" },
      { team: "home", taker: "de-rossi", result: "scored" },
      { team: "away", taker: "abidal", result: "scored" },
      { team: "home", taker: "del-piero", result: "scored" },
      { team: "away", taker: "sagnol", result: "scored" },
      { team: "home", taker: "grosso", result: "scored" },
    ],
  },
  events: [
    // Penalty after Materazzi fouled Malouda (Wikipedia, Bleacher Report).
    { type: "goal", team: "away", minute: 7, extra: 0, scorer: "zidane", assist: null, ownGoal: false, kind: "penalty" },
    // A header from Pirlo's corner (Wikipedia, Bleacher Report).
    { type: "goal", team: "home", minute: 19, extra: 0, scorer: "materazzi", assist: "pirlo", ownGoal: false },
  ],
};
