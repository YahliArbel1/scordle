// UEFA Euro 2020, round of 16: France 3–3 Switzerland, after extra time;
// Switzerland won 5–4 on penalties. UEFA: France were "the world
// champions", and it was Switzerland's "first ever EURO knockout tie" win;
// AP (ESPN): a place in the quarter-finals "for the first time in 67 years".
//
// Checked against Wikipedia ("UEFA Euro 2020 knockout stage", line-up and
// penalty boxes quoted), ESPN (gameId 560303, line-ups, report and
// commentary) and UEFA's match report: they agree on both starting XIs,
// shirt numbers, the used substitutes, the goals, extra time (no goals) and
// the shootout (Switzerland kicked first).
// - 15' and 81' Seferović: headers (UEFA). 15': no assist named.
// - 59' Benzema: header after Sommer parried Griezmann's shot (UEFA); no
//   assist credited.
// - 75' Pogba: shot from about 20 metres (ESPN); no assist.
// - 90' Gavranović: no stoppage-time figure in any source.
// - 55': Rodríguez's penalty saved by Lloris (ESPN, UEFA); not a goal.
// Uncertain:
// - 57' Benzema: Mbappé's pass (UEFA only).
// - 81' Seferović: Mbabu's assist, and 90' Gavranović: Xhaka's assist
//   (the user; no source we read names them).
// - Unused substitutes: ESPN only.

import type { Match } from "../types";

export const bucharest2021: Match = {
  id: "2021-06-28-euro-r16-fra-sui",
  competitionId: "euro",
  competition: "UEFA European Championship — Round of 16",
  date: "2021-06-28",
  venue: "National Arena, Bucharest",
  // UEFA: France were "the world champions". Approved by the user.
  hint: "The world champions are knocked out by Switzerland.",
  // difficulty-rater, approved by the user 2026-12-26 (hard; score 3 set by the user).
  difficultyRating: { fame: 2, score: 3, scorers: 2 },
  extraTime: true,
  homeTeam: {
    id: "fra",
    name: "France",
    colors: { primary: "#002654", secondary: "#ffffff" },
    players: [
      { id: "lloris", name: "Hugo Lloris", number: 1 },
      { id: "varane", name: "Raphaël Varane", number: 4 },
      { id: "lenglet", name: "Clément Lenglet", number: 5 },
      { id: "kimpembe", name: "Presnel Kimpembe", number: 3 },
      { id: "pavard", name: "Benjamin Pavard", number: 2 },
      { id: "rabiot", name: "Adrien Rabiot", number: 14 },
      { id: "pogba", name: "Paul Pogba", number: 6 },
      { id: "kante", name: "N'Golo Kanté", number: 13 },
      { id: "griezmann", name: "Antoine Griezmann", number: 7 },
      { id: "benzema", name: "Karim Benzema", number: 19 },
      { id: "mbappe", name: "Kylian Mbappé", number: 10 },
      { id: "coman", name: "Kingsley Coman", number: 20, sub: true },
      { id: "sissoko", name: "Moussa Sissoko", number: 17, sub: true },
      { id: "giroud", name: "Olivier Giroud", number: 9, sub: true },
      { id: "thuram", name: "Marcus Thuram", number: 26, sub: true },
      { id: "ben-yedder", name: "Wissam Ben Yedder", number: 22, sub: true },
      { id: "tolisso", name: "Corentin Tolisso", number: 12, sub: true },
      { id: "zouma", name: "Kurt Zouma", number: 15, sub: true },
      { id: "mandanda", name: "Steve Mandanda", number: 16, sub: true },
      { id: "lemar", name: "Thomas Lemar", number: 8, sub: true },
      { id: "l-hernandez", name: "Lucas Hernández", number: 21, sub: true },
      { id: "maignan", name: "Mike Maignan", number: 23, sub: true },
      { id: "dubois", name: "Léo Dubois", number: 24, sub: true },
    ],
  },
  awayTeam: {
    id: "sui",
    name: "Switzerland",
    colors: { primary: "#d52b1e", secondary: "#ffffff" },
    players: [
      { id: "sommer", name: "Yann Sommer", number: 1 },
      { id: "elvedi", name: "Nico Elvedi", number: 4 },
      { id: "akanji", name: "Manuel Akanji", number: 5 },
      { id: "rodriguez", name: "Ricardo Rodríguez", number: 13 },
      { id: "widmer", name: "Silvan Widmer", number: 3 },
      { id: "zuber", name: "Steven Zuber", number: 14 },
      { id: "freuler", name: "Remo Freuler", number: 8 },
      { id: "xhaka", name: "Granit Xhaka", number: 10 },
      { id: "shaqiri", name: "Xherdan Shaqiri", number: 23 },
      { id: "seferovic", name: "Haris Seferović", number: 9 },
      { id: "embolo", name: "Breel Embolo", number: 7 },
      { id: "gavranovic", name: "Mario Gavranović", number: 19, sub: true },
      { id: "mbabu", name: "Kevin Mbabu", number: 2, sub: true },
      { id: "fassnacht", name: "Christian Fassnacht", number: 16, sub: true },
      { id: "vargas", name: "Rubén Vargas", number: 11, sub: true },
      { id: "mehmedi", name: "Admir Mehmedi", number: 18, sub: true },
      { id: "schar", name: "Fabian Schär", number: 22, sub: true },
      { id: "zakaria", name: "Denis Zakaria", number: 6, sub: true },
      { id: "fernandes", name: "Edimilson Fernandes", number: 20, sub: true },
      { id: "benito", name: "Loris Benito", number: 17, sub: true },
      { id: "kobel", name: "Gregor Kobel", number: 21, sub: true },
      { id: "sow", name: "Djibril Sow", number: 15, sub: true },
      { id: "mvogo", name: "Yvon Mvogo", number: 12, sub: true },
    ],
  },
  finalScore: { home: 3, away: 3 },
  // Shootout: Wikipedia penalty box and ESPN commentary; Sommer saved
  // Mbappé's kick (ESPN, UEFA).
  penalties: {
    home: 4,
    away: 5,
    kicks: [
      { team: "away", taker: "gavranovic", result: "scored" },
      { team: "home", taker: "pogba", result: "scored" },
      { team: "away", taker: "schar", result: "scored" },
      { team: "home", taker: "giroud", result: "scored" },
      { team: "away", taker: "akanji", result: "scored" },
      { team: "home", taker: "thuram", result: "scored" },
      { team: "away", taker: "vargas", result: "scored" },
      { team: "home", taker: "kimpembe", result: "scored" },
      { team: "away", taker: "mehmedi", result: "scored" },
      { team: "home", taker: "mbappe", result: "saved" },
    ],
  },
  events: [
    // Header (UEFA).
    { type: "goal", team: "away", minute: 15, extra: 0, scorer: "seferovic", assist: null, ownGoal: false },
    // Mbappé's pass (UEFA).
    { type: "goal", team: "home", minute: 57, extra: 0, scorer: "benzema", assist: "mbappe", ownGoal: false },
    // Header after Sommer parried Griezmann's shot (UEFA).
    { type: "goal", team: "home", minute: 59, extra: 0, scorer: "benzema", assist: null, ownGoal: false },
    { type: "goal", team: "home", minute: 75, extra: 0, scorer: "pogba", assist: null, ownGoal: false },
    // Header; Mbabu's assist (the user).
    { type: "goal", team: "away", minute: 81, extra: 0, scorer: "seferovic", assist: "mbabu", ownGoal: false },
    // Xhaka's assist (the user).
    { type: "goal", team: "away", minute: 90, extra: 0, scorer: "gavranovic", assist: "xhaka", ownGoal: false },
  ],
};
