// 2012 UEFA Champions League final: Bayern Munich 1–1 Chelsea after extra
// time; Chelsea won 4–3 on penalties. Played at Bayern's own stadium.
//
// Checked against Wikipedia "2012 UEFA Champions League final" (the Details
// box and the match summary) and ESPN (gameId 341104, line-ups, scorers and
// commentary): both agree on both starting XIs, both benches (used and
// unused), shirt numbers and the goal minutes.
// Extra time and the shootout: Wikipedia ("aet", "penaltyscore=3–4") and
// ESPN ("Chelsea advances 4-3 on penalties"). Robben's extra-time penalty
// was saved by Čech (Wikipedia, Daily Maverick); it is not a goal.
// Set-ups also checked against Daily Maverick ("Bayern bottle it in Munich")
// and PA Sport (Yahoo, "On this day in 2012"):
// - Mata's corner for Drogba: Wikipedia, PA.
// Uncertain:
// - Müller's header: Wikipedia says Kroos crossed; Daily Maverick says
//   Ribéry. Kroos is used (Daily Maverick also gets other facts wrong).

import type { Match } from "../types";

export const munich2012: Match = {
  id: "2012-05-19-ucl-final-bay-che",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Final",
  date: "2012-05-19",
  venue: "Allianz Arena, Munich",
  // UEFA.com: "Shoot-out win ends Chelsea's long wait for glory". The user
  // chose this hint, which names the winner.
  hint: "Chelsea's long wait ends in Munich.",
  // difficulty-rater, approved by the user 2026-12-05 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 1 },
  homeTeam: {
    id: "bay",
    name: "Bayern Munich",
    colors: { primary: "#dc052d", secondary: "#ffffff" },
    players: [
      { id: "neuer", name: "Manuel Neuer", number: 1 },
      { id: "lahm", name: "Philipp Lahm", number: 21 },
      { id: "boateng", name: "Jérôme Boateng", number: 17 },
      { id: "tymoshchuk", name: "Anatoliy Tymoshchuk", number: 44 },
      { id: "contento", name: "Diego Contento", number: 26 },
      { id: "schweinsteiger", name: "Bastian Schweinsteiger", number: 31 },
      { id: "kroos", name: "Toni Kroos", number: 39 },
      { id: "robben", name: "Arjen Robben", number: 10 },
      { id: "muller", name: "Thomas Müller", number: 25 },
      { id: "ribery", name: "Franck Ribéry", number: 7 },
      { id: "gomez", name: "Mario Gómez", number: 33 },
      { id: "van-buyten", name: "Daniel Van Buyten", number: 5, sub: true },
      { id: "olic", name: "Ivica Olić", number: 11, sub: true },
      { id: "butt", name: "Hans-Jörg Butt", number: 22, sub: true },
      { id: "rafinha", name: "Rafinha", number: 13, sub: true },
      { id: "usami", name: "Takashi Usami", number: 14, sub: true },
      { id: "pranjic", name: "Danijel Pranjić", number: 23, sub: true },
      { id: "petersen", name: "Nils Petersen", number: 9, sub: true },
    ],
  },
  awayTeam: {
    id: "che",
    name: "Chelsea",
    colors: { primary: "#034694", secondary: "#ffffff" },
    players: [
      { id: "cech", name: "Petr Čech", number: 1 },
      { id: "bosingwa", name: "José Bosingwa", number: 17 },
      { id: "david-luiz", name: "David Luiz", number: 4 },
      { id: "cahill", name: "Gary Cahill", number: 24 },
      { id: "cole", name: "Ashley Cole", number: 3 },
      { id: "mikel", name: "John Obi Mikel", number: 12 },
      { id: "lampard", name: "Frank Lampard", number: 8 },
      { id: "kalou", name: "Salomon Kalou", number: 21 },
      { id: "mata", name: "Juan Mata", number: 10 },
      { id: "bertrand", name: "Ryan Bertrand", number: 34 },
      { id: "drogba", name: "Didier Drogba", number: 11 },
      { id: "malouda", name: "Florent Malouda", number: 15, sub: true },
      { id: "torres", name: "Fernando Torres", number: 9, sub: true },
      { id: "turnbull", name: "Ross Turnbull", number: 22, sub: true },
      { id: "ferreira", name: "Paulo Ferreira", number: 19, sub: true },
      { id: "essien", name: "Michael Essien", number: 5, sub: true },
      { id: "romeu", name: "Oriol Romeu", number: 6, sub: true },
      { id: "sturridge", name: "Daniel Sturridge", number: 23, sub: true },
    ],
  },
  finalScore: { home: 1, away: 1 },
  // Shootout: Wikipedia ("penaltyscore=3–4") and ESPN ("Chelsea advances 4-3
  // on penalties").
  extraTime: true,
  // Kicks: Wikipedia ("Lahm went first"; Mata, Olić saved; Čech "tipped"
  // Schweinsteiger's "onto the post") and ESPN's commentary (every kick in
  // order, "Penalty saved!" for Mata, Olić and Schweinsteiger).
  penalties: {
    home: 3,
    away: 4,
    kicks: [
      { team: "home", taker: "lahm", result: "scored" },
      { team: "away", taker: "mata", result: "saved" },
      { team: "home", taker: "gomez", result: "scored" },
      { team: "away", taker: "david-luiz", result: "scored" },
      { team: "home", taker: "neuer", result: "scored" },
      { team: "away", taker: "lampard", result: "scored" },
      { team: "home", taker: "olic", result: "saved" },
      { team: "away", taker: "cole", result: "scored" },
      { team: "home", taker: "schweinsteiger", result: "saved" },
      { team: "away", taker: "drogba", result: "scored" },
    ],
  },
  events: [
    // A header from Kroos's cross (Wikipedia; Daily Maverick says Ribéry).
    { type: "goal", team: "home", minute: 83, extra: 0, scorer: "muller", assist: "kroos", ownGoal: false },
    // A header from Mata's corner (Wikipedia, PA).
    { type: "goal", team: "away", minute: 88, extra: 0, scorer: "drogba", assist: "mata", ownGoal: false },
  ],
};
