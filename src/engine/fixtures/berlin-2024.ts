// UEFA Euro 2024 final: Spain 2–1 England.
//
// Checked against Wikipedia "UEFA Euro 2024 final" (the Details box and the
// match summary) and ESPN (gameId 703945, line-ups and commentary): both
// agree on both starting XIs, shirt numbers, the used substitutes and the
// goal minutes. Wikipedia lists only the substitutes who came on, so the
// unused ones were checked against ESPN and TNT Sports (line-up page): both
// list the same 9 for Spain and 12 for England, with the same numbers. Both
// give initials, so first names are the players' usual names.
// Set-ups also checked against UEFA.com's report ("Late Oyarzabal winner
// earns La Roja record fourth EURO crown") and NBC News:
// - Yamal for Williams: Wikipedia, UEFA, NBC.
// - Bellingham for Palmer: Wikipedia, UEFA, NBC, ESPN ("Assisted by Jude
//   Bellingham").
// - Cucurella's cross for Oyarzabal: Wikipedia, UEFA, NBC, ESPN ("Assisted
//   by Marc Cucurella with a cross"); 86' in all four.
// No uncertain facts.

import type { Match } from "../types";

export const berlin2024: Match = {
  id: "2024-07-14-euro-final-esp-eng",
  pool: "daily",
  competitionId: "euro",
  competition: "UEFA European Championship — Final",
  date: "2024-07-14",
  venue: "Olympiastadion, Berlin",
  // UEFA.com: Yamal became "the youngest-ever player to feature in a EURO or
  // FIFA World Cup final". Approved by the user.
  hint: "Lamine Yamal, the youngest player ever in a EURO final.",
  // difficulty-rater, approved by the user 2026-12-05 (easy).
  difficultyRating: { fame: 1, score: 2, scorers: 2 },
  homeTeam: {
    id: "esp",
    name: "Spain",
    colors: { primary: "#c60b1e", secondary: "#1d2c5e" },
    players: [
      { id: "simon", name: "Unai Simón", number: 23 },
      { id: "carvajal", name: "Dani Carvajal", number: 2 },
      { id: "le-normand", name: "Robin Le Normand", number: 3 },
      { id: "laporte", name: "Aymeric Laporte", number: 14 },
      { id: "cucurella", name: "Marc Cucurella", number: 24 },
      { id: "rodri", name: "Rodri", number: 16 },
      { id: "fabian", name: "Fabián Ruiz", number: 8 },
      { id: "yamal", name: "Lamine Yamal", number: 19 },
      { id: "olmo", name: "Dani Olmo", number: 10 },
      { id: "n-williams", name: "Nico Williams", number: 17 },
      { id: "morata", name: "Álvaro Morata", number: 7 },
      { id: "zubimendi", name: "Martín Zubimendi", number: 18, sub: true },
      { id: "oyarzabal", name: "Mikel Oyarzabal", number: 21, sub: true },
      { id: "nacho", name: "Nacho", number: 4, sub: true },
      { id: "merino", name: "Mikel Merino", number: 6, sub: true },
      { id: "raya", name: "David Raya", number: 1, sub: true },
      { id: "vivian", name: "Dani Vivian", number: 5, sub: true },
      { id: "joselu", name: "Joselu", number: 9, sub: true },
      { id: "f-torres", name: "Ferran Torres", number: 11, sub: true },
      { id: "grimaldo", name: "Álex Grimaldo", number: 12, sub: true },
      { id: "remiro", name: "Álex Remiro", number: 13, sub: true },
      { id: "baena", name: "Álex Baena", number: 15, sub: true },
      { id: "navas", name: "Jesús Navas", number: 22, sub: true },
      { id: "f-lopez", name: "Fermín López", number: 25, sub: true },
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
      { id: "guehi", name: "Marc Guéhi", number: 6 },
      { id: "saka", name: "Bukayo Saka", number: 7 },
      { id: "mainoo", name: "Kobbie Mainoo", number: 26 },
      { id: "rice", name: "Declan Rice", number: 4 },
      { id: "shaw", name: "Luke Shaw", number: 3 },
      { id: "foden", name: "Phil Foden", number: 11 },
      { id: "bellingham", name: "Jude Bellingham", number: 10 },
      { id: "kane", name: "Harry Kane", number: 9 },
      { id: "watkins", name: "Ollie Watkins", number: 19, sub: true },
      { id: "palmer", name: "Cole Palmer", number: 24, sub: true },
      { id: "toney", name: "Ivan Toney", number: 17, sub: true },
      { id: "alexander-arnold", name: "Trent Alexander-Arnold", number: 8, sub: true },
      { id: "trippier", name: "Kieran Trippier", number: 12, sub: true },
      { id: "ramsdale", name: "Aaron Ramsdale", number: 13, sub: true },
      { id: "konsa", name: "Ezri Konsa", number: 14, sub: true },
      { id: "dunk", name: "Lewis Dunk", number: 15, sub: true },
      { id: "gallagher", name: "Conor Gallagher", number: 16, sub: true },
      { id: "gordon", name: "Anthony Gordon", number: 18, sub: true },
      { id: "bowen", name: "Jarrod Bowen", number: 20, sub: true },
      { id: "eze", name: "Eberechi Eze", number: 21, sub: true },
      { id: "j-gomez", name: "Joe Gomez", number: 22, sub: true },
      { id: "henderson", name: "Dean Henderson", number: 23, sub: true },
      { id: "wharton", name: "Adam Wharton", number: 25, sub: true },
    ],
  },
  finalScore: { home: 2, away: 1 },
  events: [
    // Yamal's pass (Wikipedia, UEFA, NBC).
    { type: "goal", team: "home", minute: 47, extra: 0, scorer: "n-williams", assist: "yamal", ownGoal: false },
    // Bellingham's lay-off (Wikipedia, UEFA, NBC, ESPN).
    { type: "goal", team: "away", minute: 73, extra: 0, scorer: "palmer", assist: "bellingham", ownGoal: false },
    // Cucurella's cross (Wikipedia, UEFA, NBC, ESPN).
    { type: "goal", team: "home", minute: 86, extra: 0, scorer: "oyarzabal", assist: "cucurella", ownGoal: false },
  ],
};
