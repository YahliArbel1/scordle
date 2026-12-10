// 2026 FIFA World Cup qualification, UEFA Group I: Norway 5–0 Israel,
// 11 October 2025, Ullevaal Stadion, Oslo.
//
// Sources:
// - English Wikipedia "2026 FIFA World Cup qualification – UEFA Group I"
//   (scorers, minutes, venue) and the two national-team pages (full names).
// - ESPN line-ups and commentary pages (gameId 724844): starting XI and full
//   bench with numbers, goals with minutes, full names of the players who came on.
// - TNT Sports live-lineup page (mtc1574758): XI and full bench with numbers
//   (12 substitutes each, same players as ESPN). Its minutes run one or two higher.
// - RSSSF "Norway International Matches - Details 2025": scorers, minutes,
//   full names of Dyngeland, Hanche-Olsen and Arnstad.
// - Walla Sport match report, in Hebrew: XI and used substitutes with
//   numbers, how each goal came about. Sport1 (Maariv) match report, in Hebrew.
// - TNT Sports and beIN Sports match reports: how the goals came about.
// - Maccabi Tel Aviv's English site: Revivo started, Noy came on, Gropper
//   stayed on the bench.
//
// Assists:
// - Haaland's first: Sørloth's pass (TNT Sports, beIN Sports).
// - Haaland's second and third: Nusa's crosses (beIN Sports, Walla, Sport1).
//
// Haaland's early penalty was saved by Daniel Peretz, retaken and saved again
// (TNT Sports, beIN Sports, Walla), so no goal here is a penalty.
//
// Uncertain:
// - Haaland's first assist: Walla and Sport1 describe the goal without
//   naming Sørloth. Transfermarkt credits him (checked by the user).
// - Name spellings: "Denny Gropper" follows Maccabi Tel Aviv (ESPN and TNT
//   write "Gruper"); "Matan Baltaxa" combines TNT's "M. Baltaxa" with the
//   first name in Hebrew reports (ESPN writes "Baltaksa"); "Ethan Azoulay"
//   and "Stav Turiel" follow Wikipedia (ESPN writes "Torial").

import type { Match } from "../../types";

export const oslo2025Isr: Match = {
  id: "2025-10-11-wcq-group-nor-isr",
  pool: "daily",
  competitionId: "wcq",
  competition: "FIFA World Cup qualification — UEFA Group I",
  date: "2025-10-11",
  venue: "Ullevaal Stadion, Oslo",
  // Hint: the result (the user's wording). Approved by the user.
  hint: "Israel's humiliation in Oslo.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "nor",
    name: "Norway",
    colors: { primary: "#ba0c2f", secondary: "#00205b" },
    players: [
      { id: "nyland", name: "Ørjan Nyland", number: 1 },
      { id: "ryerson", name: "Julian Ryerson", number: 14 },
      { id: "ajer", name: "Kristoffer Ajer", number: 3 },
      { id: "heggem", name: "Torbjørn Heggem", number: 17 },
      { id: "moller-wolfe", name: "David Møller Wolfe", number: 5 },
      { id: "bobb", name: "Oscar Bobb", number: 22 },
      { id: "berge", name: "Sander Berge", number: 8 },
      { id: "berg", name: "Patrick Berg", number: 6 },
      { id: "nusa", name: "Antonio Nusa", number: 20 },
      { id: "sorloth", name: "Alexander Sørloth", number: 7 },
      { id: "haaland", name: "Erling Haaland", number: 9 },
      { id: "holmgren-pedersen", name: "Marcus Holmgren Pedersen", number: 2, sub: true },
      { id: "helland", name: "Eivind Helland", number: 4, sub: true },
      { id: "schjelderup", name: "Andreas Schjelderup", number: 10, sub: true },
      { id: "strand-larsen", name: "Jørgen Strand Larsen", number: 11, sub: true },
      { id: "dyngeland", name: "Mathias Dyngeland", number: 12, sub: true },
      { id: "selvik", name: "Egil Selvik", number: 13, sub: true },
      { id: "bjorkan", name: "Fredrik Bjørkan", number: 15, sub: true },
      { id: "horn-myhre", name: "Felix Horn Myhre", number: 16, sub: true },
      { id: "aasgaard", name: "Thelo Aasgaard", number: 18, sub: true },
      { id: "donnum", name: "Aron Dønnum", number: 19, sub: true },
      { id: "hanche-olsen", name: "Andreas Hanche-Olsen", number: 21, sub: true },
      { id: "arnstad", name: "Kristian Arnstad", number: 23, sub: true },
    ],
  },
  awayTeam: {
    id: "isr",
    name: "Israel",
    colors: { primary: "#0038b8", secondary: "#ffffff" },
    players: [
      { id: "d-peretz", name: "Daniel Peretz", number: 1 },
      { id: "dasa", name: "Eli Dasa", number: 2 },
      { id: "nachmias", name: "Idan Nachmias", number: 5 },
      { id: "blorian", name: "Or Blorian", number: 21 },
      { id: "revivo", name: "Roy Revivo", number: 3 },
      { id: "e-peretz", name: "Eliel Peretz", number: 15 },
      { id: "biton", name: "Dan Biton", number: 20 },
      { id: "abu-fani", name: "Mohammad Abu Fani", number: 16 },
      { id: "khalaili", name: "Anan Khalaili", number: 13 },
      { id: "gloukh", name: "Oscar Gloukh", number: 11 },
      { id: "solomon", name: "Manor Solomon", number: 10 },
      { id: "baltaxa", name: "Matan Baltaxa", number: 4, sub: true },
      { id: "gandelman", name: "Omri Gandelman", number: 6, sub: true },
      { id: "shua", name: "Yarden Shua", number: 7, sub: true },
      { id: "azoulay", name: "Ethan Azoulay", number: 8, sub: true },
      { id: "baribo", name: "Tai Baribo", number: 9, sub: true },
      { id: "noy", name: "Itamar Noy", number: 12, sub: true },
      { id: "mizrahi", name: "Guy Mizrahi", number: 14, sub: true },
      { id: "gropper", name: "Denny Gropper", number: 17, sub: true },
      { id: "glazer", name: "Omri Glazer", number: 18, sub: true },
      { id: "turgeman", name: "Dor Turgeman", number: 19, sub: true },
      { id: "turiel", name: "Stav Turiel", number: 22, sub: true },
      { id: "tzur", name: "Assaf Tzur", number: 23, sub: true },
    ],
  },
  finalScore: { home: 5, away: 0 },
  events: [
    // Sørloth's cross from the right went in off Khalaili.
    { type: "goal", team: "home", minute: 18, extra: 0, scorer: "khalaili", assist: null, ownGoal: true },
    // Sørloth's pass on a counter-attack, Haaland finished with his right foot.
    { type: "goal", team: "home", minute: 27, extra: 0, scorer: "haaland", assist: "sorloth", ownGoal: false },
    // Daniel Peretz's clearance hit Nachmias and went in.
    { type: "goal", team: "home", minute: 28, extra: 0, scorer: "nachmias", assist: null, ownGoal: true },
    // Nusa's cross from the left, Haaland's header.
    { type: "goal", team: "home", minute: 63, extra: 0, scorer: "haaland", assist: "nusa", ownGoal: false },
    // Another Nusa cross, another Haaland header.
    { type: "goal", team: "home", minute: 72, extra: 0, scorer: "haaland", assist: "nusa", ownGoal: false },
  ],
};
