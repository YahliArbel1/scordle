// 2024 UEFA Champions League Final: Borussia Dortmund 0–2 Real Madrid,
// Wembley Stadium, London. Real Madrid's record 15th European Cup (Wikipedia,
// UEFA.com).
//
// Checked against Wikipedia "2024 UEFA Champions League final" (match box:
// line-ups with numbers, both full benches, goals; Dortmund listed first),
// ESPN (gameId 702410: line-ups with numbers, both full benches, goals; no
// assists; Dortmund listed first) and UEFA.com's report ("Real Madrid win
// Champions League: Carvajal and Vinícius Júnior see off Dortmund": starting
// XIs, substitutions, how the goals were made; no unused substitutes).
// All three agree on both starting XIs, the substitutes who came on and the
// goal minutes; Wikipedia and ESPN agree on all 12 named substitutes per team.
// - Carvajal: a header from Kroos's corner (Wikipedia "heading in Kroos'
//   corner from the left"; UEFA "Carvajal heads in Kroos corner").
// - Vinícius Júnior: Bellingham's pass (Wikipedia "fed Vinícius"; UEFA
//   "receiving Bellingham's pass").
// No extra time: both goals in normal time, 0–2 final (all three sources).
// Uncertain: none. ESPN gives initials; full names are Wikipedia's.

import type { Match } from "../types";

export const london2024: Match = {
  id: "2024-06-01-ucl-final-bvb-rma",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Final",
  date: "2024-06-01",
  venue: "Wembley Stadium, London",
  // UEFA.com: "his final match for Los Blancos". Approved by the user.
  hint: "Toni Kroos's last match for Real Madrid.",
  // difficulty-rater, approved by the user 2026-12-09 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "bvb",
    name: "Borussia Dortmund",
    colors: { primary: "#fde100", secondary: "#000000" },
    players: [
      { id: "kobel", name: "Gregor Kobel", number: 1 },
      { id: "ryerson", name: "Julian Ryerson", number: 26 },
      { id: "hummels", name: "Mats Hummels", number: 15 },
      { id: "schlotterbeck", name: "Nico Schlotterbeck", number: 4 },
      { id: "maatsen", name: "Ian Maatsen", number: 22 },
      { id: "emre-can", name: "Emre Can", number: 23 },
      { id: "sabitzer", name: "Marcel Sabitzer", number: 20 },
      { id: "sancho", name: "Jadon Sancho", number: 10 },
      { id: "brandt", name: "Julian Brandt", number: 19 },
      { id: "adeyemi", name: "Karim Adeyemi", number: 27 },
      { id: "fullkrug", name: "Niclas Füllkrug", number: 14 },
      { id: "meyer", name: "Alexander Meyer", number: 33, sub: true },
      { id: "lotka", name: "Marcel Lotka", number: 35, sub: true },
      { id: "sule", name: "Niklas Süle", number: 25, sub: true },
      { id: "ozcan", name: "Salih Özcan", number: 6, sub: true },
      { id: "nmecha", name: "Felix Nmecha", number: 8, sub: true },
      { id: "reus", name: "Marco Reus", number: 11, sub: true },
      { id: "wolf", name: "Marius Wolf", number: 17, sub: true },
      { id: "watjen", name: "Kjell Wätjen", number: 38, sub: true },
      { id: "bynoe-gittens", name: "Jamie Bynoe-Gittens", number: 43, sub: true },
      { id: "haller", name: "Sébastien Haller", number: 9, sub: true },
      { id: "moukoko", name: "Youssoufa Moukoko", number: 18, sub: true },
      { id: "malen", name: "Donyell Malen", number: 21, sub: true },
    ],
  },
  awayTeam: {
    id: "rma",
    name: "Real Madrid",
    colors: { primary: "#ffffff", secondary: "#00529f" },
    players: [
      { id: "courtois", name: "Thibaut Courtois", number: 1 },
      { id: "carvajal", name: "Dani Carvajal", number: 2 },
      { id: "rudiger", name: "Antonio Rüdiger", number: 22 },
      { id: "nacho", name: "Nacho", number: 6 },
      { id: "mendy", name: "Ferland Mendy", number: 23 },
      { id: "camavinga", name: "Eduardo Camavinga", number: 12 },
      { id: "valverde", name: "Federico Valverde", number: 15 },
      { id: "kroos", name: "Toni Kroos", number: 8 },
      { id: "bellingham", name: "Jude Bellingham", number: 5 },
      { id: "rodrygo", name: "Rodrygo", number: 11 },
      { id: "vinicius", name: "Vinícius Júnior", number: 7 },
      { id: "lunin", name: "Andriy Lunin", number: 13, sub: true },
      { id: "kepa", name: "Kepa Arrizabalaga", number: 25, sub: true },
      { id: "militao", name: "Éder Militão", number: 3, sub: true },
      { id: "alaba", name: "David Alaba", number: 4, sub: true },
      { id: "vazquez", name: "Lucas Vázquez", number: 17, sub: true },
      { id: "f-garcia", name: "Fran García", number: 20, sub: true },
      { id: "modric", name: "Luka Modrić", number: 10, sub: true },
      { id: "tchouameni", name: "Aurélien Tchouaméni", number: 18, sub: true },
      { id: "ceballos", name: "Dani Ceballos", number: 19, sub: true },
      { id: "brahim", name: "Brahim Díaz", number: 21, sub: true },
      { id: "guler", name: "Arda Güler", number: 24, sub: true },
      { id: "joselu", name: "Joselu", number: 14, sub: true },
    ],
  },
  finalScore: { home: 0, away: 2 },
  events: [
    // A header from Kroos's corner (Wikipedia, UEFA).
    { type: "goal", team: "away", minute: 74, extra: 0, scorer: "carvajal", assist: "kroos", ownGoal: false },
    // Bellingham's pass (Wikipedia, UEFA).
    { type: "goal", team: "away", minute: 83, extra: 0, scorer: "vinicius", assist: "bellingham", ownGoal: false },
  ],
};
