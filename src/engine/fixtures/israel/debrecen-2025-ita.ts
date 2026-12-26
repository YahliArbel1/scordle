// 2026 FIFA World Cup qualifying, Group I: Israel 4–5 Italy, played in
// Debrecen, Hungary. ESPN: "a chaotic nine-goal thriller", with "two own
// goals" and "Israel scored twice in two minutes to level the score at
// 4-4"; i24: Israel came back from two goals down but lost.
//
// Line-ups and shirt numbers: ESPN (gameId 725006) and RTÉ agree on every
// number; FIGC's report and Fox Sports confirm the names and who started.
// Goals: English Wikipedia ("2026 FIFA World Cup qualification – UEFA
// Group I"), ESPN, Fox Sports, FIGC, RTÉ, beIN Sports, Walla, JNS and i24.
// - 16' Locatelli own goal, from Biton's cross (beIN, FIGC).
// - 40' Kean, assist Retegui (FIGC, Fox Sports, Walla).
// - 52' Dor Peretz, assist Solomon (Fox Sports, beIN, Walla).
// - 58' Politano, assist Retegui (ESPN, beIN, FIGC, Fox Sports).
// - 81' Raspadori, assist Frattesi (ESPN, Fox Sports, Walla).
// - 87' Bastoni own goal, from Revivo's cross (FIGC, beIN, Walla).
// - 89' Dor Peretz, header from a free-kick routine (ESPN, beIN, Walla).
// - 90+1' Tonali, assist Cambiaso (ESPN, Fox Sports).
// Uncertain:
// - 89' assist: Jehezkel (ESPN; confirmed by the user). Fox Sports and Walla
//   ("הגיע לבריבו שסידר לפרץ נגיחה מקרוב") name Baribo.
// - 54' assist: Retegui (Fox Sports; confirmed by the user).
// - Minutes one apart in some sources (FIGC: 51', 59', 86', 90'; i24: 41').
// - Shirt numbers: ESPN and RTÉ only (possibly the same data feed).
// Hint (approved by the user): from ESPN's "nine-goal thriller"; Tonali's
// winner in stoppage time (ESPN, Fox Sports).

import type { Match } from "../../types";

export const debrecen2025Ita: Match = {
  id: "2025-09-08-wcq-group-isr-ita",
  competitionId: "wcq",
  competition: "FIFA World Cup qualification — UEFA Group I",
  date: "2025-09-08",
  venue: "Nagyerdei Stadion, Debrecen",
  hint: "A goal-fest in Debrecen, settled in stoppage time.",
  difficultyRating: { fame: 2, score: 1, scorers: 2 },
  homeTeam: {
    id: "isr",
    name: "Israel",
    colors: { primary: "#0038b8", secondary: "#ffffff" },
    players: [
      { id: "d-peretz", name: "Daniel Peretz", number: 1 },
      { id: "dasa", name: "Eli Dasa", number: 2 },
      { id: "nachmias", name: "Idan Nachmias", number: 5 },
      { id: "lemkin", name: "Stav Lemkin", number: 12 },
      { id: "revivo", name: "Roy Revivo", number: 3 },
      { id: "dor-peretz", name: "Dor Peretz", number: 8 },
      { id: "e-peretz", name: "Eliel Peretz", number: 15 },
      { id: "khalaili", name: "Anan Khalaili", number: 13 },
      { id: "gloukh", name: "Oscar Gloukh", number: 11 },
      { id: "solomon", name: "Manor Solomon", number: 10 },
      { id: "biton", name: "Dan Biton", number: 20 },
      { id: "shlomo", name: "Raz Shlomo", number: 4, sub: true },
      { id: "baribo", name: "Tai Baribo", number: 9, sub: true },
      { id: "mizrahi", name: "Guy Mizrahi", number: 14, sub: true },
      { id: "jehezkel", name: "Sagiv Jehezkel", number: 17, sub: true },
      { id: "turgeman", name: "Dor Turgeman", number: 19, sub: true },
      { id: "glazer", name: "Omri Glazer", number: 18, sub: true },
      { id: "niron", name: "Omer Niron", number: 23, sub: true },
      { id: "gandelman", name: "Omri Gandelman", number: 6, sub: true },
      { id: "shua", name: "Yarden Shua", number: 7, sub: true },
      { id: "kanichowsky", name: "Gabi Kanichowsky", number: 16, sub: true },
      { id: "blorian", name: "Or Blorian", number: 21, sub: true },
      { id: "azoulay", name: "Ethane Azoulay", number: 22, sub: true },
    ],
  },
  awayTeam: {
    id: "ita",
    name: "Italy",
    colors: { primary: "#0064aa", secondary: "#ffffff" },
    players: [
      { id: "donnarumma", name: "Gianluigi Donnarumma", number: 1 },
      { id: "di-lorenzo", name: "Giovanni Di Lorenzo", number: 22 },
      { id: "mancini", name: "Gianluca Mancini", number: 23 },
      { id: "bastoni", name: "Alessandro Bastoni", number: 21 },
      { id: "dimarco", name: "Federico Dimarco", number: 3 },
      { id: "politano", name: "Matteo Politano", number: 7 },
      { id: "tonali", name: "Sandro Tonali", number: 8 },
      { id: "locatelli", name: "Manuel Locatelli", number: 5 },
      { id: "barella", name: "Nicolò Barella", number: 18 },
      { id: "kean", name: "Moise Kean", number: 11 },
      { id: "retegui", name: "Mateo Retegui", number: 9 },
      { id: "frattesi", name: "Davide Frattesi", number: 16, sub: true },
      { id: "orsolini", name: "Riccardo Orsolini", number: 17, sub: true },
      { id: "cambiaso", name: "Andrea Cambiaso", number: 19, sub: true },
      { id: "raspadori", name: "Giacomo Raspadori", number: 10, sub: true },
      { id: "maldini", name: "Daniel Maldini", number: 20, sub: true },
      { id: "meret", name: "Alex Meret", number: 12, sub: true },
      { id: "vicario", name: "Guglielmo Vicario", number: 14, sub: true },
      { id: "bellanova", name: "Raoul Bellanova", number: 2, sub: true },
      { id: "gatti", name: "Federico Gatti", number: 4, sub: true },
      { id: "rovella", name: "Nicolò Rovella", number: 6, sub: true },
      { id: "calafiori", name: "Riccardo Calafiori", number: 13, sub: true },
      { id: "esposito", name: "Pio Esposito", number: 15, sub: true },
    ],
  },
  finalScore: { home: 4, away: 5 },
  events: [
    // Locatelli turned Biton's cross into his own net (beIN, FIGC).
    { type: "goal", team: "home", minute: 16, extra: 0, scorer: "locatelli", assist: null, ownGoal: true },
    // Retegui's assist (FIGC, Fox Sports, Walla).
    { type: "goal", team: "away", minute: 40, extra: 0, scorer: "kean", assist: "retegui", ownGoal: false },
    // Solomon's assist (Fox Sports, beIN, Walla).
    { type: "goal", team: "home", minute: 52, extra: 0, scorer: "dor-peretz", assist: "solomon", ownGoal: false },
    // Retegui's assist (Fox Sports; the user).
    { type: "goal", team: "away", minute: 54, extra: 0, scorer: "kean", assist: "retegui", ownGoal: false },
    // Retegui's flick (ESPN, beIN).
    { type: "goal", team: "away", minute: 58, extra: 0, scorer: "politano", assist: "retegui", ownGoal: false },
    // Frattesi's assist (ESPN, Fox Sports, Walla).
    { type: "goal", team: "away", minute: 81, extra: 0, scorer: "raspadori", assist: "frattesi", ownGoal: false },
    // Revivo's cross hit Bastoni (FIGC, beIN, Walla).
    { type: "goal", team: "home", minute: 87, extra: 0, scorer: "bastoni", assist: null, ownGoal: true },
    // Header from a free-kick routine; Jehezkel's headed pass (ESPN; the user).
    { type: "goal", team: "home", minute: 89, extra: 0, scorer: "dor-peretz", assist: "jehezkel", ownGoal: false },
    // Cambiaso's assist (ESPN, Fox Sports).
    { type: "goal", team: "away", minute: 90, extra: 1, scorer: "tonali", assist: "cambiaso", ownGoal: false },
  ],
};
