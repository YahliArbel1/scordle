// 2022 FIFA World Cup, round of 16: Morocco 0–0 Spain, after extra time;
// Morocco won 3–0 on penalties. Wikipedia: Morocco reached "the World Cup
// quarter-finals for the first time in history" and became "the first Arab
// country to reach the quarter-finals"; Spain became "just the second team
// to fail to convert a single attempt in a World Cup penalty shoot-out".
//
// Checked against Wikipedia ("2022 FIFA World Cup knockout stage", line-up
// and penalty boxes quoted) and ESPN (gameId 633841, line-ups and
// commentary): both agree on both starting XIs, shirt numbers, the used
// substitutes, the goalless 120 minutes and the shootout order (Morocco
// kicked first).
// - Sarabia hit the post (Wikipedia, ESPN commentary): missed.
// - Soler and Busquets: saved by Bounou (Wikipedia, ESPN).
// Uncertain:
// - Benoun's kick: "saved" (ESPN); Wikipedia marks it only as not scored.
// - Unused substitutes: ESPN only.
// - Venue city: Al Rayyan (Wikipedia); ESPN says Doha.

import type { Match } from "../types";

export const alRayyan2022R16: Match = {
  id: "2022-12-06-wc-r16-mar-esp",
  competitionId: "wc",
  competition: "FIFA World Cup — Round of 16",
  date: "2022-12-06",
  venue: "Education City Stadium, Al Rayyan",
  // Wikipedia: "for the first time in history". Approved by the user.
  hint: "Morocco reach the World Cup quarter-finals for the first time.",
  // difficulty-rater, approved by the user 2026-12-26 (easy).
  difficultyRating: { fame: 2, score: 2, scorers: 1 },
  extraTime: true,
  homeTeam: {
    id: "mar",
    name: "Morocco",
    colors: { primary: "#c1272d", secondary: "#006233" },
    players: [
      { id: "bounou", name: "Yassine Bounou", number: 1 },
      { id: "hakimi", name: "Achraf Hakimi", number: 2 },
      { id: "aguerd", name: "Nayef Aguerd", number: 5 },
      { id: "saiss", name: "Romain Saïss", number: 6 },
      { id: "mazraoui", name: "Noussair Mazraoui", number: 3 },
      { id: "amrabat", name: "Sofyan Amrabat", number: 4 },
      { id: "ounahi", name: "Azzedine Ounahi", number: 8 },
      { id: "amallah", name: "Selim Amallah", number: 15 },
      { id: "ziyech", name: "Hakim Ziyech", number: 7 },
      { id: "en-nesyri", name: "Youssef En-Nesyri", number: 19 },
      { id: "boufal", name: "Sofiane Boufal", number: 17 },
      { id: "ezzalzouli", name: "Abde Ezzalzouli", number: 16, sub: true },
      { id: "attiyat-allah", name: "Yahia Attiyat Allah", number: 25, sub: true },
      { id: "cheddira", name: "Walid Cheddira", number: 21, sub: true },
      { id: "sabiri", name: "Abdelhamid Sabiri", number: 11, sub: true },
      { id: "el-yamiq", name: "Jawad El Yamiq", number: 18, sub: true },
      { id: "benoun", name: "Badr Benoun", number: 24, sub: true },
      { id: "jabrane", name: "Yahya Jabrane", number: 26, sub: true },
      { id: "el-khannouss", name: "Bilal El Khannouss", number: 23, sub: true },
      { id: "hamdallah", name: "Abderrazak Hamdallah", number: 9, sub: true },
      { id: "zaroury", name: "Anass Zaroury", number: 10, sub: true },
      { id: "tagnaouti", name: "Ahmed Reda Tagnaouti", number: 22, sub: true },
      { id: "aboukhlal", name: "Zakaria Aboukhlal", number: 14, sub: true },
      { id: "chair", name: "Ilias Chair", number: 13, sub: true },
      { id: "dari", name: "Achraf Dari", number: 20, sub: true },
      { id: "el-kajoui", name: "Munir El Kajoui", number: 12, sub: true },
    ],
  },
  awayTeam: {
    id: "esp",
    name: "Spain",
    colors: { primary: "#c60b1e", secondary: "#1d2c5e" },
    players: [
      { id: "simon", name: "Unai Simón", number: 23 },
      { id: "llorente", name: "Marcos Llorente", number: 6 },
      { id: "rodri", name: "Rodri", number: 16 },
      { id: "laporte", name: "Aymeric Laporte", number: 24 },
      { id: "alba", name: "Jordi Alba", number: 18 },
      { id: "busquets", name: "Sergio Busquets", number: 5 },
      { id: "gavi", name: "Gavi", number: 9 },
      { id: "pedri", name: "Pedri", number: 26 },
      { id: "f-torres", name: "Ferran Torres", number: 11 },
      { id: "asensio", name: "Marco Asensio", number: 10 },
      { id: "olmo", name: "Dani Olmo", number: 21 },
      { id: "morata", name: "Álvaro Morata", number: 7, sub: true },
      { id: "soler", name: "Carlos Soler", number: 19, sub: true },
      { id: "n-williams", name: "Nico Williams", number: 12, sub: true },
      { id: "balde", name: "Alejandro Balde", number: 14, sub: true },
      { id: "ansu-fati", name: "Ansu Fati", number: 25, sub: true },
      { id: "sarabia", name: "Pablo Sarabia", number: 22, sub: true },
      { id: "guillamon", name: "Hugo Guillamón", number: 15, sub: true },
      { id: "raya", name: "David Raya", number: 13, sub: true },
      { id: "carvajal", name: "Dani Carvajal", number: 20, sub: true },
      { id: "p-torres", name: "Pau Torres", number: 4, sub: true },
      { id: "koke", name: "Koke", number: 8, sub: true },
      { id: "azpilicueta", name: "César Azpilicueta", number: 2, sub: true },
      { id: "pino", name: "Yeremy Pino", number: 17, sub: true },
      { id: "e-garcia", name: "Eric García", number: 3, sub: true },
      { id: "sanchez", name: "Robert Sánchez", number: 1, sub: true },
    ],
  },
  finalScore: { home: 0, away: 0 },
  // Shootout: Wikipedia penalty box and ESPN commentary.
  penalties: {
    home: 3,
    away: 0,
    kicks: [
      { team: "home", taker: "sabiri", result: "scored" },
      { team: "away", taker: "sarabia", result: "missed" },
      { team: "home", taker: "ziyech", result: "scored" },
      { team: "away", taker: "soler", result: "saved" },
      { team: "home", taker: "benoun", result: "saved" },
      { team: "away", taker: "busquets", result: "saved" },
      { team: "home", taker: "hakimi", result: "scored" },
    ],
  },
  events: [],
};
