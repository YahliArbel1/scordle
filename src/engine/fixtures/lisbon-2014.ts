// 2014 UEFA Champions League final: Real Madrid 4–1 Atlético Madrid after
// extra time. Ramos equalised in stoppage time; Madrid scored three more in
// extra time.
//
// Checked against Wikipedia "2014 UEFA Champions League final" (the Details
// box and the match summary) and ESPN (gameId 392450, line-ups, scorers and
// commentary): both agree on both starting XIs, both benches (used and
// unused), shirt numbers and the goal minutes.
// Extra time: Wikipedia ("aet") and ESPN ("AET"). Set-ups also checked against
// UEFA.com's report ("Madrid finally fulfil Décima dream") and Atlético
// Madrid's own report ("Atlético fell in the extra time"):
// - Juanfran for Godín: Wikipedia and UEFA (he sent the ball back into the
//   area after a corner was partly cleared).
// - Modrić's corner for Ramos: Wikipedia and Atlético ("a corner kick by
//   Modric"); UEFA says "from a corner".
// - Ramos's minute: 90+3 (Wikipedia, ESPN), 93' (Atlético).
// - Bale's goal: a header from the rebound after Courtois stopped Di María's
//   shot (Wikipedia, UEFA; Atlético "a rejection from Courtois"). No source
//   credits an assist, so none is given.
// - Ronaldo for Marcelo: Wikipedia and ESPN ("Assisted by Cristiano Ronaldo").
// - Ronaldo's penalty, fouled by Gabi: Wikipedia, UEFA, ESPN ("Pen").
// No uncertain facts left.

import type { Match } from "../types";

export const lisbon2014: Match = {
  id: "2014-05-24-ucl-final-rma-atm",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Final",
  date: "2014-05-24",
  venue: "Estádio da Luz, Lisbon",
  // 'La Décima' (UEFA, Bleacher Report, Daily Maverick); UEFA: "the first
  // one-city European Cup final". The user chose to combine the two.
  hint: "'La Décima': the first European Cup final between two clubs from the same city.",
  // difficulty-rater, approved by the user 2026-12-05 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 1 },
  homeTeam: {
    id: "rma",
    name: "Real Madrid",
    colors: { primary: "#ffffff", secondary: "#00529f" },
    players: [
      { id: "casillas", name: "Iker Casillas", number: 1 },
      { id: "carvajal", name: "Dani Carvajal", number: 15 },
      { id: "varane", name: "Raphaël Varane", number: 2 },
      { id: "ramos", name: "Sergio Ramos", number: 4 },
      { id: "coentrao", name: "Fábio Coentrão", number: 5 },
      { id: "modric", name: "Luka Modrić", number: 19 },
      { id: "khedira", name: "Sami Khedira", number: 6 },
      { id: "di-maria", name: "Ángel Di María", number: 22 },
      { id: "bale", name: "Gareth Bale", number: 11 },
      { id: "benzema", name: "Karim Benzema", number: 9 },
      { id: "ronaldo", name: "Cristiano Ronaldo", number: 7 },
      { id: "d-lopez", name: "Diego López", number: 25, sub: true },
      { id: "pepe", name: "Pepe", number: 3, sub: true },
      { id: "marcelo", name: "Marcelo", number: 12, sub: true },
      { id: "arbeloa", name: "Álvaro Arbeloa", number: 17, sub: true },
      { id: "isco", name: "Isco", number: 23, sub: true },
      { id: "illarramendi", name: "Asier Illarramendi", number: 24, sub: true },
      { id: "morata", name: "Álvaro Morata", number: 21, sub: true },
    ],
  },
  awayTeam: {
    id: "atm",
    name: "Atlético Madrid",
    colors: { primary: "#cb3524", secondary: "#272e61" },
    players: [
      { id: "courtois", name: "Thibaut Courtois", number: 13 },
      { id: "juanfran", name: "Juanfran", number: 20 },
      { id: "miranda", name: "Miranda", number: 23 },
      { id: "godin", name: "Diego Godín", number: 2 },
      { id: "filipe-luis", name: "Filipe Luís", number: 3 },
      { id: "raul-garcia", name: "Raúl García", number: 8 },
      { id: "tiago", name: "Tiago", number: 5 },
      { id: "gabi", name: "Gabi", number: 14 },
      { id: "koke", name: "Koke", number: 6 },
      { id: "diego-costa", name: "Diego Costa", number: 19 },
      { id: "villa", name: "David Villa", number: 9 },
      { id: "aranzubia", name: "Dani Aranzubia", number: 1, sub: true },
      { id: "alderweireld", name: "Toby Alderweireld", number: 12, sub: true },
      { id: "m-suarez", name: "Mario Suárez", number: 4, sub: true },
      { id: "c-rodriguez", name: "Cristian Rodríguez", number: 11, sub: true },
      { id: "sosa", name: "José Sosa", number: 24, sub: true },
      { id: "diego", name: "Diego", number: 26, sub: true },
      { id: "adrian", name: "Adrián", number: 7, sub: true },
    ],
  },
  finalScore: { home: 4, away: 1 },
  extraTime: true,
  events: [
    // A header after Juanfran sent the ball back into the area (Wikipedia, UEFA).
    { type: "goal", team: "away", minute: 36, extra: 0, scorer: "godin", assist: "juanfran", ownGoal: false },
    // A header from Modrić's corner (Wikipedia, Atlético).
    { type: "goal", team: "home", minute: 90, extra: 3, scorer: "ramos", assist: "modric", ownGoal: false },
    // A header from the rebound after Courtois stopped Di María's shot (Wikipedia, UEFA).
    { type: "goal", team: "home", minute: 110, extra: 0, scorer: "bale", assist: null, ownGoal: false },
    // Ronaldo's pass (Wikipedia, ESPN).
    { type: "goal", team: "home", minute: 118, extra: 0, scorer: "marcelo", assist: "ronaldo", ownGoal: false },
    // Penalty after Gabi fouled Ronaldo (Wikipedia, UEFA).
    { type: "goal", team: "home", minute: 120, extra: 0, scorer: "ronaldo", assist: null, ownGoal: false, kind: "penalty" },
  ],
};
