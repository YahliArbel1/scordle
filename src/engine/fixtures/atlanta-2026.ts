// 2026 FIFA World Cup, round of 16: Argentina 3–2 Egypt. TNT Sports:
// Argentina "battled from 2-0 down" and "one of the World Cup's most iconic
// comebacks"; Wikipedia: the winning goal was "the 3,000th goal in
// tournament history".
//
// Checked against Wikipedia "2026 FIFA World Cup knockout stage" (line-up box
// quoted) and TNT Sports (mtc1579509): both agree on both starting XIs, shirt
// numbers, the used substitutes and the goals. The Sky Sports report agrees
// on the minutes and Lautaro Martínez's cross.
// - 79' Romero: Messi's cross (Wikipedia, TNT).
// - 83' Messi: no assist named.
// - 90+2' Fernández: Lautaro Martínez's cross (Wikipedia, TNT, Sky).
// Uncertain:
// - 15' Ibrahim (Attia's cross) and 67' Ziko (Haissem Hassan's cross):
//   Wikipedia only; TNT names no assist.
// - Fernández's goal: 90+2' (Wikipedia's box, TNT) but "92nd minute" in
//   Wikipedia's prose.
// - Unused substitutes: TNT only (13 for Egypt). TNT gives initials, so
//   Argentina's are the players' usual names and Egypt's are as printed,
//   except Mohamed El Shenawy (TNT "M. Al-Shenawi").

import type { Match } from "../types";

export const atlanta2026: Match = {
  id: "2026-07-07-wc-r16-arg-egy",
  competitionId: "wc",
  competition: "FIFA World Cup — Round of 16",
  date: "2026-07-07",
  venue: "Mercedes-Benz Stadium, Atlanta",
  // TNT Sports: "one of the World Cup's most iconic comebacks". Hint written
  // by the user.
  hint: "One of the World Cup's most iconic comebacks in recent times.",
  // difficulty-rater, approved by the user 2026-12-24 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "arg",
    name: "Argentina",
    colors: { primary: "#75aadb", secondary: "#ffffff" },
    players: [
      { id: "e-martinez", name: "Emiliano Martínez", number: 23 },
      { id: "molina", name: "Nahuel Molina", number: 26 },
      { id: "romero", name: "Cristian Romero", number: 13 },
      { id: "li-martinez", name: "Lisandro Martínez", number: 6 },
      { id: "tagliafico", name: "Nicolás Tagliafico", number: 3 },
      { id: "paredes", name: "Leandro Paredes", number: 5 },
      { id: "de-paul", name: "Rodrigo De Paul", number: 7 },
      { id: "e-fernandez", name: "Enzo Fernández", number: 24 },
      { id: "mac-allister", name: "Alexis Mac Allister", number: 20 },
      { id: "messi", name: "Lionel Messi", number: 10 },
      { id: "alvarez", name: "Julián Álvarez", number: 9 },
      { id: "la-martinez", name: "Lautaro Martínez", number: 22, sub: true },
      { id: "gonzalez", name: "Nicolás González", number: 15, sub: true },
      { id: "montiel", name: "Gonzalo Montiel", number: 4, sub: true },
      { id: "otamendi", name: "Nicolás Otamendi", number: 19, sub: true },
      { id: "medina", name: "Facundo Medina", number: 25, sub: true },
      { id: "senesi", name: "Marcos Senesi", number: 2, sub: true },
      { id: "simeone", name: "Giuliano Simeone", number: 17, sub: true },
      { id: "musso", name: "Juan Musso", number: 1, sub: true },
      { id: "barco", name: "Valentín Barco", number: 8, sub: true },
      { id: "lo-celso", name: "Giovani Lo Celso", number: 11, sub: true },
      { id: "rulli", name: "Gerónimo Rulli", number: 12, sub: true },
      { id: "palacios", name: "Exequiel Palacios", number: 14, sub: true },
      { id: "almada", name: "Thiago Almada", number: 16, sub: true },
      { id: "paz", name: "Nico Paz", number: 18, sub: true },
      { id: "j-lopez", name: "J. López", number: 21, sub: true },
    ],
  },
  awayTeam: {
    id: "egy",
    name: "Egypt",
    colors: { primary: "#c8102e", secondary: "#ffffff" },
    players: [
      { id: "shobeir", name: "Mostafa Shobeir", number: 23 },
      { id: "hany", name: "Mohamed Hany", number: 3 },
      { id: "rabia", name: "Ramy Rabia", number: 5 },
      { id: "ibrahim", name: "Yasser Ibrahim", number: 2 },
      { id: "hafez", name: "Karim Hafez", number: 15 },
      { id: "lasheen", name: "Mohanad Lasheen", number: 17 },
      { id: "attia", name: "Marwan Attia", number: 19 },
      { id: "hassan", name: "Haissem Hassan", number: 12 },
      { id: "salah", name: "Mohamed Salah", number: 10 },
      { id: "ashour", name: "Emam Ashour", number: 8 },
      { id: "ziko", name: "Mostafa Ziko", number: 11 },
      { id: "fathy", name: "Hamdy Fathy", number: 14, sub: true },
      { id: "trezeguet", name: "Trézéguet", number: 7, sub: true },
      { id: "marmoush", name: "Omar Marmoush", number: 22, sub: true },
      { id: "zizo", name: "Zizo", number: 25, sub: true },
      { id: "el-shenawy", name: "Mohamed El Shenawy", number: 1, sub: true },
      { id: "abdulmajeed", name: "H. Abdulmajeed", number: 4, sub: true },
      { id: "abdelkarim", name: "H. Abdelkarim", number: 9, sub: true },
      { id: "soliman", name: "M. Soliman", number: 16, sub: true },
      { id: "donga", name: "N. Donga", number: 18, sub: true },
      { id: "adel", name: "I. Adel", number: 20, sub: true },
      { id: "saber", name: "M. Saber", number: 21, sub: true },
      { id: "t-alaa", name: "T. Alaa", number: 24, sub: true },
      { id: "m-alaa", name: "M. Alaa", number: 26, sub: true },
    ],
  },
  finalScore: { home: 3, away: 2 },
  events: [
    // Attia's cross (Wikipedia).
    { type: "goal", team: "away", minute: 15, extra: 0, scorer: "ibrahim", assist: "attia", ownGoal: false },
    // Haissem Hassan's cross (Wikipedia).
    { type: "goal", team: "away", minute: 67, extra: 0, scorer: "ziko", assist: "hassan", ownGoal: false },
    // Messi's cross (Wikipedia, TNT).
    { type: "goal", team: "home", minute: 79, extra: 0, scorer: "romero", assist: "messi", ownGoal: false },
    { type: "goal", team: "home", minute: 83, extra: 0, scorer: "messi", assist: null, ownGoal: false },
    // Lautaro Martínez's cross (Wikipedia, TNT, Sky).
    { type: "goal", team: "home", minute: 90, extra: 2, scorer: "e-fernandez", assist: "la-martinez", ownGoal: false },
  ],
};
