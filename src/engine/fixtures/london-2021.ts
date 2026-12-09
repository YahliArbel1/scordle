// UEFA Euro 2020 final (played 11 July 2021): Italy 1–1 England after extra
// time at Wembley; Italy won 3–2 on penalties.
//
// Checked against Wikipedia "UEFA Euro 2020 final" (the Details box and the
// match summary), ESPN (gameId 560294, line-ups page) and UEFA.com's match
// report ("Italy 1-1 England, aet (3-2 on pens): Donnarumma the hero as
// Azzurri win EURO 2020!"). All three agree on both starting XIs, the used
// substitutes and the goal minutes; Wikipedia and ESPN agree on the shirt
// numbers.
// Extra time and the shootout: Wikipedia ("a.e.t.", Italy won 3–2 on
// penalties), ESPN ("Italy win 3-2 on penalties") and UEFA.com ("aet (3-2 on
// pens)"). No goal in extra time in any of them.
// The unused substitutes: Wikipedia lists only the players who came on. ESPN
// and the DFB data centre (datencenter.dfb.de) list the same unused players
// for both teams (Italy 6, England 7). Their shirt numbers come from ESPN and
// Wikipedia "UEFA Euro 2020 squads"; both agree.
// Set-ups:
// - Shaw's goal: Trippier's cross after Kane's pass (Wikipedia, UEFA.com).
// - Bonucci's goal: from close range after Pickford turned Verratti's header
//   onto the post (Wikipedia, UEFA.com). No source credits an assist, so
//   none is given.
// Uncertain:
// - Rashford's shootout kick: Wikipedia ("hit the left-hand post") and
//   UEFA.com ("struck the post") make it a miss; ESPN's line-ups page lists
//   it as "saved". "missed", by the majority.

import type { Match } from "../types";

export const london2021: Match = {
  id: "2021-07-11-euro-final-ita-eng",
  pool: "daily",
  competitionId: "euro",
  competition: "UEFA European Championship — Final",
  date: "2021-07-11",
  venue: "Wembley Stadium, London",
  // UEFA.com: "their first ever EURO showpiece"; at Wembley (Wikipedia,
  // ESPN). Approved by the user.
  hint: "England's first EURO final, played at home.",
  // difficulty-rater, approved by the user 2026-12-09 (easy).
  difficultyRating: { fame: 1, score: 2, scorers: 2 },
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
      { id: "jorginho", name: "Jorginho", number: 8 },
      { id: "barella", name: "Nicolò Barella", number: 18 },
      { id: "verratti", name: "Marco Verratti", number: 6 },
      { id: "chiesa", name: "Federico Chiesa", number: 14 },
      { id: "insigne", name: "Lorenzo Insigne", number: 10 },
      { id: "immobile", name: "Ciro Immobile", number: 17 },
      { id: "cristante", name: "Bryan Cristante", number: 16, sub: true },
      { id: "berardi", name: "Domenico Berardi", number: 11, sub: true },
      { id: "bernardeschi", name: "Federico Bernardeschi", number: 20, sub: true },
      { id: "belotti", name: "Andrea Belotti", number: 9, sub: true },
      { id: "locatelli", name: "Manuel Locatelli", number: 5, sub: true },
      { id: "florenzi", name: "Alessandro Florenzi", number: 24, sub: true },
      { id: "sirigu", name: "Salvatore Sirigu", number: 1, sub: true },
      { id: "meret", name: "Alex Meret", number: 26, sub: true },
      { id: "acerbi", name: "Francesco Acerbi", number: 15, sub: true },
      { id: "bastoni", name: "Alessandro Bastoni", number: 23, sub: true },
      { id: "toloi", name: "Rafael Tolói", number: 25, sub: true },
      { id: "pessina", name: "Matteo Pessina", number: 12, sub: true },
    ],
  },
  awayTeam: {
    id: "eng",
    name: "England",
    colors: { primary: "#ffffff", secondary: "#1d2c5e" },
    players: [
      { id: "pickford", name: "Jordan Pickford", number: 1 },
      { id: "walker", name: "Kyle Walker", number: 2 },
      { id: "stones", name: "John Stones", number: 5 },
      { id: "maguire", name: "Harry Maguire", number: 6 },
      { id: "trippier", name: "Kieran Trippier", number: 12 },
      { id: "rice", name: "Declan Rice", number: 4 },
      { id: "phillips", name: "Kalvin Phillips", number: 14 },
      { id: "shaw", name: "Luke Shaw", number: 3 },
      { id: "mount", name: "Mason Mount", number: 19 },
      { id: "sterling", name: "Raheem Sterling", number: 10 },
      { id: "kane", name: "Harry Kane", number: 9 },
      { id: "saka", name: "Bukayo Saka", number: 25, sub: true },
      { id: "henderson", name: "Jordan Henderson", number: 8, sub: true },
      { id: "grealish", name: "Jack Grealish", number: 7, sub: true },
      { id: "rashford", name: "Marcus Rashford", number: 11, sub: true },
      { id: "sancho", name: "Jadon Sancho", number: 17, sub: true },
      { id: "johnstone", name: "Sam Johnstone", number: 23, sub: true },
      { id: "ramsdale", name: "Aaron Ramsdale", number: 13, sub: true },
      { id: "coady", name: "Conor Coady", number: 16, sub: true },
      { id: "james", name: "Reece James", number: 24, sub: true },
      { id: "mings", name: "Tyrone Mings", number: 15, sub: true },
      { id: "bellingham", name: "Jude Bellingham", number: 26, sub: true },
      { id: "calvert-lewin", name: "Dominic Calvert-Lewin", number: 18, sub: true },
    ],
  },
  finalScore: { home: 1, away: 1 },
  // Shootout: Wikipedia (Italy won 3–2), ESPN ("Italy win 3-2 on
  // penalties") and UEFA.com ("3-2 on pens").
  extraTime: true,
  // Kicks: Wikipedia's match box (both teams' kicks in order) and summary
  // (Italy kicked first after winning the coin toss; Pickford saved from
  // Belotti; Rashford "hit the left-hand post"; Sancho, Jorginho and Saka
  // saved), ESPN (every kick, round by round, Italy first) and UEFA.com
  // ("Pickford denied Andrea Belotti and Jorginho"; "Rashford struck the
  // post"; Donnarumma denied Sancho and Saka). ESPN lists Rashford's kick as
  // "saved" (see Uncertain above).
  penalties: {
    home: 3,
    away: 2,
    kicks: [
      { team: "home", taker: "berardi", result: "scored" },
      { team: "away", taker: "kane", result: "scored" },
      { team: "home", taker: "belotti", result: "saved" },
      { team: "away", taker: "maguire", result: "scored" },
      { team: "home", taker: "bonucci", result: "scored" },
      { team: "away", taker: "rashford", result: "missed" },
      { team: "home", taker: "bernardeschi", result: "scored" },
      { team: "away", taker: "sancho", result: "saved" },
      { team: "home", taker: "jorginho", result: "saved" },
      { team: "away", taker: "saka", result: "saved" },
    ],
  },
  events: [
    // Trippier's cross after Kane's pass (Wikipedia, UEFA.com).
    { type: "goal", team: "away", minute: 2, extra: 0, scorer: "shaw", assist: "trippier", ownGoal: false },
    // From close range after Pickford turned Verratti's header onto the post
    // (Wikipedia, UEFA.com).
    { type: "goal", team: "home", minute: 67, extra: 0, scorer: "bonucci", assist: null, ownGoal: false },
  ],
};
