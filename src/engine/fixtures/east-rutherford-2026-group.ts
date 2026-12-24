// 2026 FIFA World Cup, Group C: Brazil 1–1 Morocco. TNT Sports: "Top
// 10-ranked contenders went head-to-head in the opening clash in Group C";
// Vinícius Júnior was Man of the Match (Wikipedia).
//
// Checked against Wikipedia "2026 FIFA World Cup Group C" (line-up box
// quoted) and TNT Sports (mtc1579433): both agree on both starting XIs,
// shirt numbers, the used substitutes and the goals.
// - 21' Saibari: Brahim Díaz's through ball (Wikipedia, TNT).
// - 32' Vinícius Júnior: no assist named.
// Uncertain:
// - Unused substitutes: TNT only. TNT gives initials, so their full names
//   are the players' usual names where certain; the rest are as printed.
//   TNT lists two players: 2 "Éderson" and 23 "Ederson".
// - TNT calls the stadium "New York New Jersey Stadium" in its commentary;
//   Wikipedia and TNT's line-up page "MetLife Stadium".

import type { Match } from "../types";

export const eastRutherford2026Group: Match = {
  id: "2026-06-13-wc-group-bra-mar",
  competitionId: "wc",
  competition: "FIFA World Cup — Group stage",
  date: "2026-06-13",
  venue: "MetLife Stadium, East Rutherford",
  // Saibari's first-time chip (TNT) / lob (Wikipedia) in the Group C opener.
  // Approved by the user.
  hint: "Saibari chips Brazil in the Group C opener.",
  // difficulty-rater, approved by the user 2026-12-24 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "bra",
    name: "Brazil",
    colors: { primary: "#ffdc02", secondary: "#009c3b" },
    players: [
      { id: "alisson", name: "Alisson", number: 1 },
      { id: "ibanez", name: "Roger Ibañez", number: 24 },
      { id: "marquinhos", name: "Marquinhos", number: 4 },
      { id: "gabriel", name: "Gabriel Magalhães", number: 3 },
      { id: "douglas-santos", name: "Douglas Santos", number: 16 },
      { id: "paqueta", name: "Lucas Paquetá", number: 20 },
      { id: "casemiro", name: "Casemiro", number: 5 },
      { id: "guimaraes", name: "Bruno Guimarães", number: 8 },
      { id: "vinicius", name: "Vinícius Júnior", number: 7 },
      { id: "igor-thiago", name: "Igor Thiago", number: 25 },
      { id: "raphinha", name: "Raphinha", number: 11 },
      { id: "danilo", name: "Danilo Luiz", number: 13, sub: true },
      { id: "fabinho", name: "Fabinho", number: 17, sub: true },
      { id: "luiz-henrique", name: "Luiz Henrique", number: 21, sub: true },
      { id: "cunha", name: "Matheus Cunha", number: 9, sub: true },
      { id: "danilo-santos", name: "Danilo Santos", number: 18, sub: true },
      { id: "ederson-mid", name: "Éderson", number: 2, sub: true },
      { id: "alex-sandro", name: "Alex Sandro", number: 6, sub: true },
      { id: "weverton", name: "Weverton", number: 12, sub: true },
      { id: "bremer", name: "Gleison Bremer", number: 14, sub: true },
      { id: "leo-pereira", name: "Léo Pereira", number: 15, sub: true },
      { id: "endrick", name: "Endrick", number: 19, sub: true },
      { id: "martinelli", name: "Gabriel Martinelli", number: 22, sub: true },
      { id: "ederson", name: "Ederson", number: 23, sub: true },
      { id: "rayan", name: "Rayan", number: 26, sub: true },
    ],
  },
  awayTeam: {
    id: "mar",
    name: "Morocco",
    colors: { primary: "#c1272d", secondary: "#006233" },
    players: [
      { id: "bounou", name: "Yassine Bounou", number: 1 },
      { id: "hakimi", name: "Achraf Hakimi", number: 2 },
      { id: "diop", name: "Issa Diop", number: 14 },
      { id: "riad", name: "Chadi Riad", number: 18 },
      { id: "mazraoui", name: "Noussair Mazraoui", number: 3 },
      { id: "el-aynaoui", name: "Neil El Aynaoui", number: 24 },
      { id: "bouaddi", name: "Ayyoub Bouaddi", number: 6 },
      { id: "b-diaz", name: "Brahim Díaz", number: 10 },
      { id: "ounahi", name: "Azzedine Ounahi", number: 8 },
      { id: "el-khannouss", name: "Bilal El Khannouss", number: 23 },
      { id: "saibari", name: "Ismael Saibari", number: 11 },
      { id: "el-mourabet", name: "Samir El Mourabet", number: 15, sub: true },
      { id: "talbi", name: "Chemsdine Talbi", number: 7, sub: true },
      { id: "amaimouni", name: "Ayoube Amaimouni", number: 21, sub: true },
      { id: "salah-eddine", name: "Anass Salah-Eddine", number: 26, sub: true },
      { id: "rahimi", name: "Soufiane Rahimi", number: 9, sub: true },
      { id: "amrabat", name: "Sofyan Amrabat", number: 4, sub: true },
      { id: "saadane", name: "M. Saadane", number: 5, sub: true },
      { id: "munir", name: "Munir", number: 12, sub: true },
      { id: "el-ouahdi", name: "Zakaria El Ouahdi", number: 13, sub: true },
      { id: "yassine", name: "G. Yassine", number: 16, sub: true },
      { id: "sbai", name: "A. Sbaï", number: 17, sub: true },
      { id: "belammari", name: "Y. Belammari", number: 19, sub: true },
      { id: "el-kaabi", name: "Ayoub El Kaabi", number: 20, sub: true },
      { id: "tagnaouti", name: "A. Tagnaouti", number: 22, sub: true },
      { id: "halhal", name: "R. Halhal", number: 25, sub: true },
    ],
  },
  finalScore: { home: 1, away: 1 },
  events: [
    // Brahim Díaz's through ball (Wikipedia, TNT).
    { type: "goal", team: "away", minute: 21, extra: 0, scorer: "saibari", assist: "b-diaz", ownGoal: false },
    { type: "goal", team: "home", minute: 32, extra: 0, scorer: "vinicius", assist: null, ownGoal: false },
  ],
};
