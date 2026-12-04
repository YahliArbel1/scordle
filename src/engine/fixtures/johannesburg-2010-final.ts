// 2010 FIFA World Cup final: Netherlands 0–1 Spain after extra time, Spain's
// first World Cup (AP, UPI).
//
// Checked against Wikipedia "2010 FIFA World Cup final" (the Details box and
// the match summary) and TNT Sports (line-up page): both agree on both
// starting XIs, shirt numbers and the used substitutes. ESPN's line-up page
// for this match is empty. Extra time: Wikipedia ("aet"), AP and UPI (116th
// minute).
// Goal also checked against AP (ESPN wire), UPI and SI:
// - Fàbregas's pass for Iniesta: Wikipedia, AP, UPI, SI ("helped set up").
// Uncertain:
// - Unused substitutes (9 each): TNT Sports only; Wikipedia lists only the
//   players who came on. TNT gives initials, so first names are the
//   players' usual names.

import type { Match } from "../types";

export const johannesburg2010Final: Match = {
  id: "2010-07-11-wc-final-ned-esp",
  pool: "daily",
  competitionId: "wc",
  competition: "FIFA World Cup — Final",
  date: "2010-07-11",
  venue: "Soccer City, Johannesburg",
  // Spain's first World Cup (AP, UPI). Approved by the user.
  hint: "Spain's first World Cup.",
  // difficulty-rater, approved by the user 2026-12-05 (easy).
  difficultyRating: { fame: 1, score: 1, scorers: 1 },
  homeTeam: {
    id: "ned",
    name: "Netherlands",
    colors: { primary: "#f36c21", secondary: "#ffffff" },
    players: [
      { id: "stekelenburg", name: "Maarten Stekelenburg", number: 1 },
      { id: "van-der-wiel", name: "Gregory van der Wiel", number: 2 },
      { id: "heitinga", name: "John Heitinga", number: 3 },
      { id: "mathijsen", name: "Joris Mathijsen", number: 4 },
      { id: "van-bronckhorst", name: "Giovanni van Bronckhorst", number: 5 },
      { id: "van-bommel", name: "Mark van Bommel", number: 6 },
      { id: "de-jong", name: "Nigel de Jong", number: 8 },
      { id: "robben", name: "Arjen Robben", number: 11 },
      { id: "sneijder", name: "Wesley Sneijder", number: 10 },
      { id: "kuyt", name: "Dirk Kuyt", number: 7 },
      { id: "van-persie", name: "Robin van Persie", number: 9 },
      { id: "elia", name: "Eljero Elia", number: 17, sub: true },
      { id: "van-der-vaart", name: "Rafael van der Vaart", number: 23, sub: true },
      { id: "braafheid", name: "Edson Braafheid", number: 15, sub: true },
      { id: "boulahrouz", name: "Khalid Boulahrouz", number: 12, sub: true },
      { id: "ooijer", name: "André Ooijer", number: 13, sub: true },
      { id: "de-zeeuw", name: "Demy de Zeeuw", number: 14, sub: true },
      { id: "vorm", name: "Michel Vorm", number: 16, sub: true },
      { id: "schaars", name: "Stijn Schaars", number: 18, sub: true },
      { id: "babel", name: "Ryan Babel", number: 19, sub: true },
      { id: "afellay", name: "Ibrahim Afellay", number: 20, sub: true },
      { id: "huntelaar", name: "Klaas-Jan Huntelaar", number: 21, sub: true },
      { id: "boschker", name: "Sander Boschker", number: 22, sub: true },
    ],
  },
  awayTeam: {
    id: "esp",
    name: "Spain",
    colors: { primary: "#c60b1e", secondary: "#1d2c5e" },
    players: [
      { id: "casillas", name: "Iker Casillas", number: 1 },
      { id: "ramos", name: "Sergio Ramos", number: 15 },
      { id: "pique", name: "Gerard Piqué", number: 3 },
      { id: "puyol", name: "Carles Puyol", number: 5 },
      { id: "capdevila", name: "Joan Capdevila", number: 11 },
      { id: "busquets", name: "Sergio Busquets", number: 16 },
      { id: "alonso", name: "Xabi Alonso", number: 14 },
      { id: "xavi", name: "Xavi", number: 8 },
      { id: "iniesta", name: "Andrés Iniesta", number: 6 },
      { id: "pedro", name: "Pedro", number: 18 },
      { id: "villa", name: "David Villa", number: 7 },
      { id: "navas", name: "Jesús Navas", number: 22, sub: true },
      { id: "fabregas", name: "Cesc Fàbregas", number: 10, sub: true },
      { id: "torres", name: "Fernando Torres", number: 9, sub: true },
      { id: "albiol", name: "Raúl Albiol", number: 2, sub: true },
      { id: "marchena", name: "Carlos Marchena", number: 4, sub: true },
      { id: "valdes", name: "Víctor Valdés", number: 12, sub: true },
      { id: "mata", name: "Juan Mata", number: 13, sub: true },
      { id: "arbeloa", name: "Álvaro Arbeloa", number: 17, sub: true },
      { id: "llorente", name: "Fernando Llorente", number: 19, sub: true },
      { id: "j-martinez", name: "Javi Martínez", number: 20, sub: true },
      { id: "silva", name: "David Silva", number: 21, sub: true },
      { id: "reina", name: "Pepe Reina", number: 23, sub: true },
    ],
  },
  finalScore: { home: 0, away: 1 },
  extraTime: true,
  events: [
    // Fàbregas's pass (Wikipedia, AP, UPI, SI).
    { type: "goal", team: "away", minute: 116, extra: 0, scorer: "iniesta", assist: "fabregas", ownGoal: false },
  ],
};
