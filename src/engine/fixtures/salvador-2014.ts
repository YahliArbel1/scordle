// 2014 FIFA World Cup, group stage: Spain 1–5 Netherlands, a rematch of the
// 2010 final (Wikipedia).
//
// Checked against Wikipedia "2014 FIFA World Cup Group B" and ESPN (gameId
// 383301, line-ups and scorers): both agree on both starting XIs, shirt
// numbers and the used substitutes. Wikipedia lists only the substitutes who
// came on, so the unused ones were checked against ESPN and TNT Sports
// (line-up page): both list the same 9 for each team, with the same numbers.
// Both give initials, so first names are the players' usual names.
// Set-ups also checked against FIFA ("Revenge tastes sweet for five-star
// Oranje"), UEFA.com ("Spain dismantled by rampant Netherlands") and ESPN's
// AP report:
// - Alonso's penalty, Costa fouled by De Vrij: Wikipedia, UEFA.
// - Blind for both of the first two Dutch goals: Wikipedia, FIFA (the
//   first), UEFA, AP.
// - Sneijder's free kick for De Vrij: Wikipedia, FIFA, UEFA, AP.
// - Van Persie's second: Casillas miscontrolled a back-pass (Wikipedia,
//   FIFA). No assist.
// Uncertain:
// - De Vrij's minute: 64 (Wikipedia, FIFA) or 65 (ESPN). 64, by the majority.
// - Robben's second: Blind's assist on Transfermarkt (checked by the user);
//   ESPN's AP report describes Robben controlling a long Blind pass (without
//   a minute); FIFA says the move "began with a long ball" without naming
//   the passer. Wikipedia says it followed a Sneijder pass.

import type { Match } from "../types";

export const salvador2014: Match = {
  id: "2014-06-13-wc-group-esp-ned",
  pool: "daily",
  competitionId: "wc",
  competition: "FIFA World Cup — Group stage",
  date: "2014-06-13",
  venue: "Arena Fonte Nova, Salvador",
  // FIFA: "that breathtaking flying header". Approved by the user.
  hint: "Van Persie's flying header.",
  // difficulty-rater, approved by the user 2026-12-05 (medium).
  difficultyRating: { fame: 2, score: 1, scorers: 1 },
  homeTeam: {
    id: "esp",
    name: "Spain",
    colors: { primary: "#c60b1e", secondary: "#1d2c5e" },
    players: [
      { id: "casillas", name: "Iker Casillas", number: 1 },
      { id: "azpilicueta", name: "César Azpilicueta", number: 22 },
      { id: "pique", name: "Gerard Piqué", number: 3 },
      { id: "ramos", name: "Sergio Ramos", number: 15 },
      { id: "alba", name: "Jordi Alba", number: 18 },
      { id: "xavi", name: "Xavi", number: 8 },
      { id: "busquets", name: "Sergio Busquets", number: 16 },
      { id: "alonso", name: "Xabi Alonso", number: 14 },
      { id: "silva", name: "David Silva", number: 21 },
      { id: "iniesta", name: "Andrés Iniesta", number: 6 },
      { id: "costa", name: "Diego Costa", number: 19 },
      { id: "pedro", name: "Pedro", number: 11, sub: true },
      { id: "torres", name: "Fernando Torres", number: 9, sub: true },
      { id: "fabregas", name: "Cesc Fàbregas", number: 10, sub: true },
      { id: "villa", name: "David Villa", number: 7, sub: true },
      { id: "j-martinez", name: "Javi Martínez", number: 4, sub: true },
      { id: "cazorla", name: "Santi Cazorla", number: 20, sub: true },
      { id: "de-gea", name: "David de Gea", number: 12, sub: true },
      { id: "koke", name: "Koke", number: 17, sub: true },
      { id: "juanfran", name: "Juanfran", number: 5, sub: true },
      { id: "mata", name: "Juan Mata", number: 13, sub: true },
      { id: "albiol", name: "Raúl Albiol", number: 2, sub: true },
      { id: "reina", name: "Pepe Reina", number: 23, sub: true },
    ],
  },
  awayTeam: {
    id: "ned",
    name: "Netherlands",
    colors: { primary: "#f36c21", secondary: "#ffffff" },
    players: [
      { id: "cillessen", name: "Jasper Cillessen", number: 1 },
      { id: "vlaar", name: "Ron Vlaar", number: 2 },
      { id: "de-vrij", name: "Stefan de Vrij", number: 3 },
      { id: "martins-indi", name: "Bruno Martins Indi", number: 4 },
      { id: "janmaat", name: "Daryl Janmaat", number: 7 },
      { id: "blind", name: "Daley Blind", number: 5 },
      { id: "de-guzman", name: "Jonathan de Guzmán", number: 8 },
      { id: "de-jong", name: "Nigel de Jong", number: 6 },
      { id: "sneijder", name: "Wesley Sneijder", number: 10 },
      { id: "van-persie", name: "Robin van Persie", number: 9 },
      { id: "robben", name: "Arjen Robben", number: 11 },
      { id: "wijnaldum", name: "Georginio Wijnaldum", number: 20, sub: true },
      { id: "veltman", name: "Joël Veltman", number: 13, sub: true },
      { id: "lens", name: "Jeremain Lens", number: 17, sub: true },
      { id: "fer", name: "Leroy Fer", number: 18, sub: true },
      { id: "vorm", name: "Michel Vorm", number: 22, sub: true },
      { id: "krul", name: "Tim Krul", number: 23, sub: true },
      { id: "kongolo", name: "Terence Kongolo", number: 14, sub: true },
      { id: "huntelaar", name: "Klaas-Jan Huntelaar", number: 19, sub: true },
      { id: "kuyt", name: "Dirk Kuyt", number: 15, sub: true },
      { id: "depay", name: "Memphis Depay", number: 21, sub: true },
      { id: "clasie", name: "Jordy Clasie", number: 16, sub: true },
      { id: "verhaegh", name: "Paul Verhaegh", number: 12, sub: true },
    ],
  },
  finalScore: { home: 1, away: 5 },
  events: [
    // Penalty after De Vrij fouled Costa (Wikipedia, UEFA).
    { type: "goal", team: "home", minute: 27, extra: 0, scorer: "alonso", assist: null, ownGoal: false, kind: "penalty" },
    // A header from Blind's long ball (Wikipedia, FIFA, UEFA, AP).
    { type: "goal", team: "away", minute: 44, extra: 0, scorer: "van-persie", assist: "blind", ownGoal: false },
    // Blind's ball behind the defence (Wikipedia, UEFA, AP).
    { type: "goal", team: "away", minute: 53, extra: 0, scorer: "robben", assist: "blind", ownGoal: false },
    // From Sneijder's free kick (Wikipedia, FIFA, UEFA, AP).
    { type: "goal", team: "away", minute: 64, extra: 0, scorer: "de-vrij", assist: "sneijder", ownGoal: false },
    // Casillas miscontrolled a back-pass (Wikipedia, FIFA).
    { type: "goal", team: "away", minute: 72, extra: 0, scorer: "van-persie", assist: null, ownGoal: false },
    // A run past the defenders and the goalkeeper (Wikipedia, FIFA, UEFA);
    // Blind's assist (Transfermarkt, AP).
    { type: "goal", team: "away", minute: 80, extra: 0, scorer: "robben", assist: "blind", ownGoal: false },
  ],
};
