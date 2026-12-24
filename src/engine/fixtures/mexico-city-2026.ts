// 2026 FIFA World Cup, round of 16: Mexico 2–3 England. Wikipedia: the
// "first time Mexico lost a World Cup game at the Azteca"; England finished
// with ten men after Quansah's red card (54', Wikipedia).
//
// Checked against Wikipedia "2026 FIFA World Cup knockout stage" (line-up box
// quoted) and TNT Sports (mtc1579510): both agree on both starting XIs, shirt
// numbers, the used substitutes and the goals.
// - 36' Bellingham: Wikipedia "after a cross from Bukayo Saka"; TNT's
//   commentary has Saka at the back post.
// - 38' Bellingham: Kane's pass (Wikipedia, TNT).
// - 42' Quiñones: the ball broke to him after a free kick (Wikipedia): no
//   assist.
// - 60' Kane, 69' Jiménez: penalties (Wikipedia, TNT).
// Uncertain:
// - Unused substitutes: TNT only. TNT gives initials, so their full names
//   are the players' usual names; "A. González" is written as printed.
// - Saka's assist: clearly stated only by Wikipedia.
// - TNT names the stadium "Estadio Banorte"; Wikipedia "Estadio Azteca".

import type { Match } from "../types";

export const mexicoCity2026: Match = {
  id: "2026-07-05-wc-r16-mex-eng",
  competitionId: "wc",
  competition: "FIFA World Cup — Round of 16",
  date: "2026-07-05",
  venue: "Estadio Azteca, Mexico City",
  // Wikipedia: Quansah sent off at 54'. Approved by the user.
  hint: "England win at the Azteca with ten men.",
  // difficulty-rater, approved by the user 2026-12-24 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 1 },
  homeTeam: {
    id: "mex",
    name: "Mexico",
    colors: { primary: "#006847", secondary: "#ffffff" },
    players: [
      { id: "rangel", name: "Raúl Rangel", number: 1 },
      { id: "j-sanchez", name: "Jorge Sánchez", number: 2 },
      { id: "montes", name: "César Montes", number: 3 },
      { id: "vasquez", name: "Johan Vásquez", number: 5 },
      { id: "gallardo", name: "Jesús Gallardo", number: 23 },
      { id: "lira", name: "Érik Lira", number: 6 },
      { id: "mora", name: "Gilberto Mora", number: 19 },
      { id: "romo", name: "Luis Romo", number: 7 },
      { id: "alvarado", name: "Roberto Alvarado", number: 25 },
      { id: "jimenez", name: "Raúl Jiménez", number: 9 },
      { id: "quinones", name: "Julián Quiñones", number: 16 },
      { id: "e-alvarez", name: "Edson Álvarez", number: 4, sub: true },
      { id: "gutierrez", name: "Brian Gutiérrez", number: 26, sub: true },
      { id: "gimenez", name: "Santiago Giménez", number: 11, sub: true },
      { id: "fidalgo", name: "Álvaro Fidalgo", number: 8, sub: true },
      { id: "g-martinez", name: "Guillermo Martínez", number: 22, sub: true },
      { id: "vega", name: "Alexis Vega", number: 10, sub: true },
      { id: "acevedo", name: "Carlos Acevedo", number: 12, sub: true },
      { id: "ochoa", name: "Guillermo Ochoa", number: 13, sub: true },
      { id: "a-gonzalez", name: "A. González", number: 14, sub: true },
      { id: "reyes", name: "Israel Reyes", number: 15, sub: true },
      { id: "pineda", name: "Orbelín Pineda", number: 17, sub: true },
      { id: "vargas", name: "Obed Vargas", number: 18, sub: true },
      { id: "m-chavez", name: "Mateo Chávez", number: 20, sub: true },
      { id: "huerta", name: "César Huerta", number: 21, sub: true },
      { id: "l-chavez", name: "Luis Chávez", number: 24, sub: true },
    ],
  },
  awayTeam: {
    id: "eng",
    name: "England",
    colors: { primary: "#ffffff", secondary: "#1d2c5e" },
    players: [
      { id: "pickford", name: "Jordan Pickford", number: 1 },
      { id: "konsa", name: "Ezri Konsa", number: 2 },
      { id: "oreilly", name: "Nico O'Reilly", number: 3 },
      { id: "rice", name: "Declan Rice", number: 4 },
      { id: "guehi", name: "Marc Guéhi", number: 6 },
      { id: "quansah", name: "Jarell Quansah", number: 26 },
      { id: "anderson", name: "Elliot Anderson", number: 8 },
      { id: "saka", name: "Bukayo Saka", number: 7 },
      { id: "bellingham", name: "Jude Bellingham", number: 10 },
      { id: "gordon", name: "Anthony Gordon", number: 18 },
      { id: "kane", name: "Harry Kane", number: 9 },
      { id: "stones", name: "John Stones", number: 5, sub: true },
      { id: "burn", name: "Dan Burn", number: 15, sub: true },
      { id: "spence", name: "Djed Spence", number: 25, sub: true },
      { id: "rogers", name: "Morgan Rogers", number: 17, sub: true },
      { id: "rashford", name: "Marcus Rashford", number: 11, sub: true },
      { id: "chalobah", name: "Trevoh Chalobah", number: 12, sub: true },
      { id: "d-henderson", name: "Dean Henderson", number: 13, sub: true },
      { id: "j-henderson", name: "Jordan Henderson", number: 14, sub: true },
      { id: "mainoo", name: "Kobbie Mainoo", number: 16, sub: true },
      { id: "watkins", name: "Ollie Watkins", number: 19, sub: true },
      { id: "madueke", name: "Noni Madueke", number: 20, sub: true },
      { id: "eze", name: "Eberechi Eze", number: 21, sub: true },
      { id: "toney", name: "Ivan Toney", number: 22, sub: true },
      { id: "trafford", name: "James Trafford", number: 23, sub: true },
      { id: "james", name: "Reece James", number: 24, sub: true },
    ],
  },
  finalScore: { home: 2, away: 3 },
  events: [
    // Saka's cross (Wikipedia).
    { type: "goal", team: "away", minute: 36, extra: 0, scorer: "bellingham", assist: "saka", ownGoal: false },
    // Kane's pass (Wikipedia, TNT).
    { type: "goal", team: "away", minute: 38, extra: 0, scorer: "bellingham", assist: "kane", ownGoal: false },
    { type: "goal", team: "home", minute: 42, extra: 0, scorer: "quinones", assist: null, ownGoal: false },
    { type: "goal", team: "away", minute: 60, extra: 0, scorer: "kane", assist: null, ownGoal: false, kind: "penalty" },
    { type: "goal", team: "home", minute: 69, extra: 0, scorer: "jimenez", assist: null, ownGoal: false, kind: "penalty" },
  ],
};
