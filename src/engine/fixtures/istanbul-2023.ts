// 2023 UEFA Champions League final: Manchester City 1–0 Inter Milan.
// Wikipedia: City's "first-ever European Cup", and City "achieved the
// continental treble"; ESPN: "Man City beat Inter for 1st UCL title, clinch
// treble".
//
// Checked against Wikipedia ("2023 UEFA Champions League final", line-up
// boxes quoted) and ESPN (gameId 668516, line-ups and commentary): both
// agree on both starting XIs, shirt numbers, the full benches, the
// substitutions and the goal.
// - 68' Rodri: no assist (the user; Wikipedia's match summary mentions
//   Bernardo Silva's pulled-back pass).

import type { Match } from "../types";

export const istanbul2023: Match = {
  id: "2023-06-10-ucl-final-mci-int",
  competitionId: "ucl",
  competition: "UEFA Champions League — Final",
  date: "2023-06-10",
  venue: "Atatürk Olympic Stadium, Istanbul",
  // Wikipedia, ESPN: first title and the treble. Approved by the user.
  hint: "Manchester City's first Champions League title, which completes their treble.",
  // difficulty-rater, approved by the user 2026-12-26 (easy).
  difficultyRating: { fame: 2, score: 2, scorers: 1 },
  homeTeam: {
    id: "mci",
    name: "Manchester City",
    colors: { primary: "#6cabdd", secondary: "#ffffff" },
    players: [
      { id: "ederson", name: "Ederson", number: 31 },
      { id: "akanji", name: "Manuel Akanji", number: 25 },
      { id: "dias", name: "Rúben Dias", number: 3 },
      { id: "ake", name: "Nathan Aké", number: 6 },
      { id: "stones", name: "John Stones", number: 5 },
      { id: "rodri", name: "Rodri", number: 16 },
      { id: "b-silva", name: "Bernardo Silva", number: 20 },
      { id: "de-bruyne", name: "Kevin De Bruyne", number: 17 },
      { id: "gundogan", name: "İlkay Gündoğan", number: 8 },
      { id: "grealish", name: "Jack Grealish", number: 10 },
      { id: "haaland", name: "Erling Haaland", number: 9 },
      { id: "foden", name: "Phil Foden", number: 47, sub: true },
      { id: "walker", name: "Kyle Walker", number: 2, sub: true },
      { id: "ortega", name: "Stefan Ortega", number: 18, sub: true },
      { id: "carson", name: "Scott Carson", number: 33, sub: true },
      { id: "laporte", name: "Aymeric Laporte", number: 14, sub: true },
      { id: "s-gomez", name: "Sergio Gómez", number: 21, sub: true },
      { id: "lewis", name: "Rico Lewis", number: 82, sub: true },
      { id: "phillips", name: "Kalvin Phillips", number: 4, sub: true },
      { id: "perrone", name: "Máximo Perrone", number: 32, sub: true },
      { id: "palmer", name: "Cole Palmer", number: 80, sub: true },
      { id: "alvarez", name: "Julián Álvarez", number: 19, sub: true },
      { id: "mahrez", name: "Riyad Mahrez", number: 26, sub: true },
    ],
  },
  awayTeam: {
    id: "int",
    name: "Inter Milan",
    colors: { primary: "#0068a8", secondary: "#000000" },
    players: [
      { id: "onana", name: "André Onana", number: 24 },
      { id: "darmian", name: "Matteo Darmian", number: 36 },
      { id: "acerbi", name: "Francesco Acerbi", number: 15 },
      { id: "bastoni", name: "Alessandro Bastoni", number: 95 },
      { id: "dumfries", name: "Denzel Dumfries", number: 2 },
      { id: "barella", name: "Nicolò Barella", number: 23 },
      { id: "brozovic", name: "Marcelo Brozović", number: 77 },
      { id: "calhanoglu", name: "Hakan Çalhanoğlu", number: 20 },
      { id: "dimarco", name: "Federico Dimarco", number: 32 },
      { id: "lautaro", name: "Lautaro Martínez", number: 10 },
      { id: "dzeko", name: "Edin Džeko", number: 9 },
      { id: "lukaku", name: "Romelu Lukaku", number: 90, sub: true },
      { id: "bellanova", name: "Raoul Bellanova", number: 12, sub: true },
      { id: "gosens", name: "Robin Gosens", number: 8, sub: true },
      { id: "d-ambrosio", name: "Danilo D'Ambrosio", number: 33, sub: true },
      { id: "mkhitaryan", name: "Henrikh Mkhitaryan", number: 22, sub: true },
      { id: "handanovic", name: "Samir Handanović", number: 1, sub: true },
      { id: "cordaz", name: "Alex Cordaz", number: 21, sub: true },
      { id: "de-vrij", name: "Stefan de Vrij", number: 6, sub: true },
      { id: "skriniar", name: "Milan Škriniar", number: 37, sub: true },
      { id: "gagliardini", name: "Roberto Gagliardini", number: 5, sub: true },
      { id: "asllani", name: "Kristjan Asllani", number: 14, sub: true },
      { id: "correa", name: "Joaquín Correa", number: 11, sub: true },
    ],
  },
  finalScore: { home: 1, away: 0 },
  events: [
    { type: "goal", team: "home", minute: 68, extra: 0, scorer: "rodri", assist: null, ownGoal: false },
  ],
};
