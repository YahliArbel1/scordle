// 2021–22 UEFA Champions League, semi-final second leg: Real Madrid 3–1
// Manchester City after extra time (Real won 6–5 on aggregate). Rodrygo,
// a substitute, scored twice in a minute at the end of normal time.
//
// Checked against Wikipedia "2021–22 UEFA Champions League knockout phase"
// (scorers, minutes, the penalty; no line-ups), ESPN (gameId 634249:
// line-ups with numbers, both benches, report, commentary) and UEFA.com's
// report (the starting XIs, every substitution with its minute, the goals):
// ESPN and UEFA agree on both starting XIs and the substitutes who came on.
// Extra time: Wikipedia ("aet"), ESPN ("AET"; "a 2-1 lead at the end of
// regulation").
// - Rodrygo 90': Benzema's cutback (UEFA; ESPN's report "a Benzema pass").
// - Rodrygo 90+1': a header from Carvajal's cross (UEFA, ESPN's report).
// - Benzema 95': a penalty (Wikipedia, ESPN, UEFA).
// - Mahrez 73': Bernardo Silva's pass (Transfermarkt, checked by the user;
//   UEFA and ESPN name no passer).
// Uncertain:
// - Unused substitutes (6 Real Madrid, 7 Man City): ESPN only. First names
//   are the players' usual names.

import type { Match } from "../types";

export const madrid2022: Match = {
  id: "2022-05-04-ucl-sf-rma-mci",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Semi-final, second leg",
  date: "2022-05-04",
  venue: "Santiago Bernabéu, Madrid",
  // ESPN: "one of the all-time great European comebacks"; Rodrygo's goals
  // came at the end of normal time. Approved by the user.
  hint: "Rodrygo's late miracle at the Bernabéu.",
  // difficulty-rater, approved by the user 2026-12-05 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "rma",
    name: "Real Madrid",
    colors: { primary: "#ffffff", secondary: "#00529f" },
    players: [
      { id: "courtois", name: "Thibaut Courtois", number: 1 },
      { id: "carvajal", name: "Dani Carvajal", number: 2 },
      { id: "militao", name: "Éder Militão", number: 3 },
      { id: "nacho", name: "Nacho", number: 6 },
      { id: "mendy", name: "Ferland Mendy", number: 23 },
      { id: "casemiro", name: "Casemiro", number: 14 },
      { id: "kroos", name: "Toni Kroos", number: 8 },
      { id: "modric", name: "Luka Modrić", number: 10 },
      { id: "valverde", name: "Federico Valverde", number: 15 },
      { id: "vinicius", name: "Vinícius Júnior", number: 20 },
      { id: "benzema", name: "Karim Benzema", number: 9 },
      { id: "rodrygo", name: "Rodrygo", number: 21, sub: true },
      { id: "asensio", name: "Marco Asensio", number: 11, sub: true },
      { id: "camavinga", name: "Eduardo Camavinga", number: 25, sub: true },
      { id: "ceballos", name: "Dani Ceballos", number: 19, sub: true },
      { id: "vazquez", name: "Lucas Vázquez", number: 17, sub: true },
      { id: "vallejo", name: "Jesús Vallejo", number: 5, sub: true },
      { id: "alaba", name: "David Alaba", number: 4, sub: true },
      { id: "fuidias", name: "Toni Fuidias", number: 40, sub: true },
      { id: "jovic", name: "Luka Jović", number: 16, sub: true },
      { id: "mariano", name: "Mariano Díaz", number: 24, sub: true },
      { id: "lunin", name: "Andriy Lunin", number: 13, sub: true },
      { id: "marcelo", name: "Marcelo", number: 12, sub: true },
    ],
  },
  awayTeam: {
    id: "mci",
    name: "Manchester City",
    colors: { primary: "#6cabdd", secondary: "#ffffff" },
    players: [
      { id: "ederson", name: "Ederson", number: 31 },
      { id: "walker", name: "Kyle Walker", number: 2 },
      { id: "dias", name: "Rúben Dias", number: 3 },
      { id: "laporte", name: "Aymeric Laporte", number: 14 },
      { id: "cancelo", name: "João Cancelo", number: 27 },
      { id: "rodri", name: "Rodri", number: 16 },
      { id: "de-bruyne", name: "Kevin De Bruyne", number: 17 },
      { id: "b-silva", name: "Bernardo Silva", number: 20 },
      { id: "foden", name: "Phil Foden", number: 47 },
      { id: "jesus", name: "Gabriel Jesus", number: 9 },
      { id: "mahrez", name: "Riyad Mahrez", number: 26 },
      { id: "gundogan", name: "İlkay Gündoğan", number: 8, sub: true },
      { id: "zinchenko", name: "Oleksandr Zinchenko", number: 11, sub: true },
      { id: "grealish", name: "Jack Grealish", number: 10, sub: true },
      { id: "fernandinho", name: "Fernandinho", number: 25, sub: true },
      { id: "sterling", name: "Raheem Sterling", number: 7, sub: true },
      { id: "carson", name: "Scott Carson", number: 33, sub: true },
      { id: "lavia", name: "Roméo Lavia", number: 90, sub: true },
      { id: "ake", name: "Nathan Aké", number: 6, sub: true },
      { id: "egan-riley", name: "CJ Egan-Riley", number: 56, sub: true },
      { id: "mcatee", name: "James McAtee", number: 87, sub: true },
      { id: "steffen", name: "Zack Steffen", number: 13, sub: true },
      { id: "palmer", name: "Cole Palmer", number: 80, sub: true },
    ],
  },
  finalScore: { home: 3, away: 1 },
  extraTime: true,
  events: [
    // A first-time shot (UEFA); Bernardo Silva's pass (Transfermarkt, checked by the user).
    { type: "goal", team: "away", minute: 73, extra: 0, scorer: "mahrez", assist: "b-silva", ownGoal: false },
    // Benzema's cutback (UEFA, ESPN).
    { type: "goal", team: "home", minute: 90, extra: 0, scorer: "rodrygo", assist: "benzema", ownGoal: false },
    // A header from Carvajal's cross (UEFA, ESPN).
    { type: "goal", team: "home", minute: 90, extra: 1, scorer: "rodrygo", assist: "carvajal", ownGoal: false },
    // A penalty (Wikipedia, ESPN, UEFA).
    { type: "goal", team: "home", minute: 95, extra: 0, scorer: "benzema", assist: null, ownGoal: false, kind: "penalty" },
  ],
};
