// 2002-03 UEFA Champions League, first group stage, Group F:
// Maccabi Haifa 3–0 Manchester United, 29 October 2002, GSP Stadium, Nicosia.
// Haifa's home matches were played in Cyprus because of the security situation
// (Wikipedia, Hebrew Wikipedia).
//
// Sources:
// - UEFA.com match report: date, venue, how each goal came about.
// - ESPN line-ups page (gameId 64169): starting XI and full bench, most shirt
//   numbers, goals with minutes.
// - Irish Times match report: starting XI, full bench (same players as ESPN),
//   goals with minutes.
// - English Wikipedia "2002–03 UEFA Champions League group stage": date, venue,
//   scorers, minutes.
// - Walla Sport match report, in Hebrew, and Jerusalem Post match report:
//   starting XI and how each goal came about.
// - Irish Examiner (two reports): how each goal came about.
// - DFB data center (Haifa's 2002-03 squad and both Leverkusen matches):
//   Haifa shirt numbers.
// - mufcinfo.com (this match) and English Wikipedia's 2002–03 Manchester
//   United season page: United shirt numbers.
// - RSSSF Israeli squads 2002/03: full names of Haifa players.
//
// Uncertain:
// - Žutautas's assist: no source names a passer. Irish Examiner says Katan
//   "turned the ball inside" on the counter-attack just before, without saying
//   he passed to Žutautas. Left null.
// - Katan's assist: Žutautas, only from Transfermarkt (checked by the user).
//   No other source names a passer.
// - Katan's minute: 40 (UEFA, ESPN, Irish Times, Wikipedia) or 41 (Walla,
//   Irish Examiner). 40 used, as on Transfermarkt (checked by the user).
// - Yakubu's minute: 77 (UEFA, ESPN, Irish Times, Wikipedia) or 76 (Walla,
//   Irish Examiner's "14 minutes from time" for the foul). 77 used
//   (Transfermarkt has 78).
// - Zandberg's number: 13 (ESPN, also in two other matches that season) or 17
//   (DFB squad and Leverkusen match pages). 13 used, from this match's page and
//   Transfermarkt (checked by the user).
// - Harazi's number 3: only ESPN (DFB has none for him).
// - Numbers of Žutautas (2), Yakubu (10) and Sivilia (8): only DFB, from the
//   season squad (ESPN has none for them).
// - Name spellings vary: Jubrin is "Kamal Jubrin" in RSSSF, "Camal Gabrin" in
//   ESPN and "Camel Gabarin" in DFB; Sivilia is "Sevilia" in ESPN and RSSSF;
//   Aouate is "Awat" in the newspapers.

import type { Match } from "../../types";

export const nicosia2002Mun: Match = {
  id: "2002-10-29-ucl-group-hai-mun",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Group F",
  date: "2002-10-29",
  venue: "GSP Stadium, Nicosia",
  // Hint: UEFA report (a "famous" win, GSP Stadium, Nicosia); Hebrew Wikipedia (Haifa's
  // home matches in Cyprus). Approved by the user.
  hint: "A famous Haifa 'home' night in Cyprus.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 1, score: 1, scorers: 2 },
  homeTeam: {
    id: "hai",
    name: "Maccabi Haifa",
    colors: { primary: "#00703c", secondary: "#ffffff" },
    players: [
      { id: "aouate", name: "Dudu Aouate", number: 44 },
      { id: "zano", name: "Avishay Zano", number: 16 },
      { id: "benado", name: "Arik Benado", number: 4 },
      { id: "harazi", name: "Alon Harazi", number: 3 },
      { id: "keisi", name: "Adoram Keisi", number: 6 },
      { id: "badir", name: "Walid Badir", number: 5 },
      { id: "zutautas", name: "Raimondas Žutautas", number: 2 },
      { id: "pralija", name: "Nenad Pralija", number: 28 },
      { id: "rosso", name: "Giovanni Rosso", number: 11 },
      { id: "katan", name: "Yaniv Katan", number: 20 },
      { id: "yakubu", name: "Yakubu Ayegbeni", number: 10 },
      { id: "almadon", name: "Tom Almadon", number: 22, sub: true },
      { id: "sivilia", name: "Nir Sivilia", number: 8, sub: true },
      { id: "r-cohen", name: "Rafi Cohen", number: 9, sub: true },
      { id: "zandberg", name: "Michael Zandberg", number: 13, sub: true },
      { id: "israilevich", name: "Guillermo Israilevich", number: 18, sub: true },
      { id: "jubrin", name: "Kamal Jubrin", number: 21, sub: true },
      { id: "almoshnino", name: "Eyal Almoshnino", number: 26, sub: true },
    ],
  },
  awayTeam: {
    id: "mun",
    name: "Manchester United",
    colors: { primary: "#da291c", secondary: "#000000" },
    players: [
      { id: "ricardo", name: "Ricardo López", number: 19 },
      { id: "g-neville", name: "Gary Neville", number: 2 },
      { id: "ferdinand", name: "Rio Ferdinand", number: 6 },
      { id: "o-shea", name: "John O'Shea", number: 22 },
      { id: "silvestre", name: "Mikaël Silvestre", number: 27 },
      { id: "p-neville", name: "Phil Neville", number: 3 },
      { id: "scholes", name: "Paul Scholes", number: 18 },
      { id: "fortune", name: "Quinton Fortune", number: 25 },
      { id: "richardson", name: "Kieran Richardson", number: 42 },
      { id: "solskjaer", name: "Ole Gunnar Solskjær", number: 20 },
      { id: "forlan", name: "Diego Forlán", number: 21 },
      { id: "carroll", name: "Roy Carroll", number: 13, sub: true },
      { id: "may", name: "David May", number: 14, sub: true },
      { id: "pugh", name: "Danny Pugh", number: 26, sub: true },
      { id: "roche", name: "Lee Roche", number: 34, sub: true },
      { id: "lynch", name: "Mark Lynch", number: 38, sub: true },
      { id: "nardiello", name: "Daniel Nardiello", number: 40, sub: true },
      { id: "timm", name: "Mads Timm", number: 43, sub: true },
    ],
  },
  finalScore: { home: 3, away: 0 },
  events: [
    // Katan got past O'Shea and shot from long range.
    { type: "goal", team: "home", minute: 40, extra: 0, scorer: "katan", assist: "zutautas", ownGoal: false },
    // Žutautas's long-range shot on a counter-attack.
    { type: "goal", team: "home", minute: 56, extra: 0, scorer: "zutautas", assist: null, ownGoal: false },
    // Penalty, after Ricardo brought down Žutautas.
    { type: "goal", team: "home", minute: 77, extra: 0, scorer: "yakubu", assist: null, ownGoal: false, kind: "penalty" },
  ],
};
