// 2026 FIFA World Cup, semi-final: England 1–2 Argentina. The FA: "Late
// goals from Enzo Fernandez and Lautaro Martinez dramatically overturned
// Anthony Gordon's opener"; ESPN (AP): Argentina "now one step away from
// back-to-back titles".
//
// Checked against Wikipedia ("2026 FIFA World Cup knockout stage", line-up
// boxes quoted), ESPN (gameId 760515, line-ups, report and commentary) and
// The FA's match centre: they agree on both starting XIs, shirt numbers, the
// benches, the substitutes used and the goals.
// - 55' Gordon: Rogers's low cross (Wikipedia, ESPN, The FA).
// - 85' Enzo Fernández: Messi's pass (Wikipedia, ESPN commentary); The FA
//   names no assist.
// - 90+2' Lautaro Martínez: header from Messi's cross (Wikipedia, ESPN,
//   The FA).
// Uncertain:
// - Lautaro's goal: 90+2' (ESPN, Wikipedia's box) or 90+3' (The FA's goal
//   line; its box says 92').
// - Enzo Fernández's goal: The FA says it came after "a short corner"; ESPN's
//   shot map says regular play.

import type { Match } from "../types";

export const atlanta2026Sf: Match = {
  id: "2026-07-15-wc-sf-eng-arg",
  competitionId: "wc",
  competition: "FIFA World Cup — Semi-final",
  date: "2026-07-15",
  venue: "Mercedes-Benz Stadium, Atlanta",
  // Wikipedia, ESPN: Messi assisted both goals; Wikipedia: Argentina reach the
  // final "for the second consecutive time". Approved by the user.
  hint: "Messi sets up a late comeback to reach another World Cup final.",
  // difficulty-rater, approved by the user 2026-12-26 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "eng",
    name: "England",
    colors: { primary: "#ffffff", secondary: "#1d2c5e" },
    players: [
      { id: "pickford", name: "Jordan Pickford", number: 1 },
      { id: "james", name: "Reece James", number: 24 },
      { id: "stones", name: "John Stones", number: 5 },
      { id: "guehi", name: "Marc Guéhi", number: 6 },
      { id: "spence", name: "Djed Spence", number: 25 },
      { id: "rice", name: "Declan Rice", number: 4 },
      { id: "anderson", name: "Elliot Anderson", number: 8 },
      { id: "bellingham", name: "Jude Bellingham", number: 10 },
      { id: "rogers", name: "Morgan Rogers", number: 17 },
      { id: "gordon", name: "Anthony Gordon", number: 18 },
      { id: "kane", name: "Harry Kane", number: 9 },
      { id: "konsa", name: "Ezri Konsa", number: 2, sub: true },
      { id: "burn", name: "Dan Burn", number: 15, sub: true },
      { id: "o-reilly", name: "Nico O'Reilly", number: 3, sub: true },
      { id: "toney", name: "Ivan Toney", number: 22, sub: true },
      { id: "rashford", name: "Marcus Rashford", number: 11, sub: true },
      { id: "saka", name: "Bukayo Saka", number: 7, sub: true },
      { id: "chalobah", name: "Trevoh Chalobah", number: 12, sub: true },
      { id: "d-henderson", name: "Dean Henderson", number: 13, sub: true },
      { id: "j-henderson", name: "Jordan Henderson", number: 14, sub: true },
      { id: "mainoo", name: "Kobbie Mainoo", number: 16, sub: true },
      { id: "watkins", name: "Ollie Watkins", number: 19, sub: true },
      { id: "madueke", name: "Noni Madueke", number: 20, sub: true },
      { id: "eze", name: "Eberechi Eze", number: 21, sub: true },
      { id: "trafford", name: "James Trafford", number: 23, sub: true },
    ],
  },
  awayTeam: {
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
      { id: "simeone", name: "Giuliano Simeone", number: 17 },
      { id: "mac-allister", name: "Alexis Mac Allister", number: 20 },
      { id: "e-fernandez", name: "Enzo Fernández", number: 24 },
      { id: "alvarez", name: "Julián Álvarez", number: 9 },
      { id: "messi", name: "Lionel Messi", number: 10 },
      { id: "n-gonzalez", name: "Nicolás González", number: 15, sub: true },
      { id: "de-paul", name: "Rodrigo De Paul", number: 7, sub: true },
      { id: "montiel", name: "Gonzalo Montiel", number: 4, sub: true },
      { id: "otamendi", name: "Nicolás Otamendi", number: 19, sub: true },
      { id: "la-martinez", name: "Lautaro Martínez", number: 22, sub: true },
      { id: "musso", name: "Juan Musso", number: 1, sub: true },
      { id: "senesi", name: "Marcos Senesi", number: 2, sub: true },
      { id: "barco", name: "Valentín Barco", number: 8, sub: true },
      { id: "lo-celso", name: "Giovani Lo Celso", number: 11, sub: true },
      { id: "rulli", name: "Gerónimo Rulli", number: 12, sub: true },
      { id: "palacios", name: "Exequiel Palacios", number: 14, sub: true },
      { id: "almada", name: "Thiago Almada", number: 16, sub: true },
      { id: "paz", name: "Nico Paz", number: 18, sub: true },
      { id: "j-m-lopez", name: "José Manuel López", number: 21, sub: true },
      { id: "medina", name: "Facundo Medina", number: 25, sub: true },
    ],
  },
  finalScore: { home: 1, away: 2 },
  events: [
    // Rogers's low cross (Wikipedia, ESPN, The FA).
    { type: "goal", team: "home", minute: 55, extra: 0, scorer: "gordon", assist: "rogers", ownGoal: false },
    // Messi's pass (Wikipedia, ESPN).
    { type: "goal", team: "away", minute: 85, extra: 0, scorer: "e-fernandez", assist: "messi", ownGoal: false },
    // Header from Messi's cross (Wikipedia, ESPN, The FA).
    { type: "goal", team: "away", minute: 90, extra: 2, scorer: "la-martinez", assist: "messi", ownGoal: false },
  ],
};
