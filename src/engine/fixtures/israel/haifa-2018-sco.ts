// UEFA Nations League 2018–19, League C, Group 1: Israel 2–1 Scotland. ESPN:
// "Israel rally past 10-man Scotland after Kieran Tierney own goal"; Walla
// and Sport1: Israel's first win from behind since September 2008.
//
// Line-ups and shirt numbers: ESPN (gameId 505583) and TNT Sports agree on
// both XIs and benches; the Scottish FA's report (names only) agrees too.
// Goals: English Wikipedia ("2018–19 UEFA Nations League C"), ESPN, Sky
// Sports, FourFourTwo, Walla and Sport1 (TNT gives each minute one later).
// - 25' Mulgrew, penalty after Peretz fouled Naismith (Wikipedia, ESPN,
//   FourFourTwo).
// - 52' Dor Peretz, assist Tawatha (Sky Sports, FourFourTwo, Walla, Sport1).
// - 74' Tierney own goal, from Kiyal's cross (Sky Sports, FourFourTwo,
//   Walla, Sport1).
// Hint (approved by the user): Walla and Sport1, first comeback win since
// September 2008; Souttar sent off (ESPN, Sky Sports). Rated hard by the user.
// Uncertain:
// - Own goal minute: 74' (ESPN's scoreboard, Walla, Transfermarkt per the
//   user; TNT's 75' is one later, as for every goal) or 75' (Wikipedia, Sky
//   Sports, Sport1). The user chose 74'.
// - Names: "Biram Kiyal" as ESPN spells it (TNT: "Beram Kayal").
// - Scotland's colours: approximate.

import type { Match } from "../../types";

export const haifa2018Sco: Match = {
  id: "2018-10-11-unl-group-isr-sco",
  competitionId: "unl",
  competition: "UEFA Nations League — League C, Group 1",
  date: "2018-10-11",
  venue: "Sammy Ofer Stadium, Haifa",
  hint: "Israel's first comeback win since 2008, against ten-man Scotland.",
  difficultyRating: { fame: 3, score: 2, scorers: 3 },
  homeTeam: {
    id: "isr",
    name: "Israel",
    colors: { primary: "#0038b8", secondary: "#ffffff" },
    players: [
      { id: "harush", name: "Ariel Harush", number: 1 },
      { id: "dasa", name: "Eli Dasa", number: 2 },
      { id: "yeini", name: "Sheran Yeini", number: 12 },
      { id: "ben-harush", name: "Omri Ben Harush", number: 20 },
      { id: "tibi", name: "Eitan Tibi", number: 21 },
      { id: "natcho", name: "Bibras Natcho", number: 6 },
      { id: "kiyal", name: "Biram Kiyal", number: 7 },
      { id: "dor-peretz", name: "Dor Peretz", number: 8 },
      { id: "tawatha", name: "Taleb Tawatha", number: 13 },
      { id: "dabbur", name: "Munas Dabbur", number: 9 },
      { id: "sahar", name: "Ben Sahar", number: 14 },
      { id: "saba", name: "Dia Saba", number: 19, sub: true },
      { id: "atar", name: "Eliran Atar", number: 16, sub: true },
      { id: "einbinder", name: "Dan Einbinder", number: 11, sub: true },
      { id: "kannadli", name: "Mahmud Kannadli", number: 23, sub: true },
      { id: "awwad", name: "Mohammad Awwad", number: 17, sub: true },
      { id: "glazer", name: "Dan Glazer", number: 3, sub: true },
      { id: "b-bitton", name: "Ben Bitton", number: 22, sub: true },
      { id: "micha", name: "Dor Micha", number: 15, sub: true },
      { id: "hemed", name: "Tomer Hemed", number: 10, sub: true },
      { id: "habashi", name: "Ayad Habashi", number: 4, sub: true },
      { id: "tzedek", name: "Shir Tzedek", number: 5, sub: true },
      { id: "haimov", name: "Guy Haimov", number: 18, sub: true },
    ],
  },
  awayTeam: {
    id: "sco",
    name: "Scotland",
    colors: { primary: "#1d2c5e", secondary: "#ffffff" },
    players: [
      { id: "a-mcgregor", name: "Allan McGregor", number: 1 },
      { id: "odonnell", name: "Stephen O'Donnell", number: 2 },
      { id: "robertson", name: "Andy Robertson", number: 3 },
      { id: "souttar", name: "John Souttar", number: 4 },
      { id: "mulgrew", name: "Charlie Mulgrew", number: 5 },
      { id: "tierney", name: "Kieran Tierney", number: 6 },
      { id: "mcginn", name: "John McGinn", number: 7 },
      { id: "mcdonald", name: "Kevin McDonald", number: 8 },
      { id: "c-mcgregor", name: "Callum McGregor", number: 11 },
      { id: "naismith", name: "Steven Naismith", number: 9 },
      { id: "russell", name: "Johnny Russell", number: 10 },
      { id: "mckenna", name: "Scott McKenna", number: 14, sub: true },
      { id: "forrest", name: "James Forrest", number: 17, sub: true },
      { id: "mcburnie", name: "Oliver McBurnie", number: 18, sub: true },
      { id: "gordon", name: "Craig Gordon", number: 12, sub: true },
      { id: "mclaughlin", name: "Jon McLaughlin", number: 20, sub: true },
      { id: "hendry", name: "Jack Hendry", number: 13, sub: true },
      { id: "shinnie", name: "Graeme Shinnie", number: 15, sub: true },
      { id: "armstrong", name: "Stuart Armstrong", number: 16, sub: true },
    ],
  },
  finalScore: { home: 2, away: 1 },
  events: [
    // Penalty after Peretz fouled Naismith (ESPN, Sky Sports, FourFourTwo).
    { type: "goal", team: "away", minute: 25, extra: 0, scorer: "mulgrew", assist: null, ownGoal: false, kind: "penalty" },
    // Tawatha cut inside and passed to Peretz (Sky Sports, Walla, Sport1).
    { type: "goal", team: "home", minute: 52, extra: 0, scorer: "dor-peretz", assist: "tawatha", ownGoal: false },
    // Kiyal's cross turned in by Tierney (Sky Sports, Walla, Sport1).
    { type: "goal", team: "home", minute: 74, extra: 0, scorer: "tierney", assist: null, ownGoal: true },
  ],
};
