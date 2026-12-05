// 2022–23 Premier League: Liverpool 7–0 Manchester United, at Anfield.
//
// Line-ups checked against ESPN (gameId 638074: line-ups, numbers, both
// benches and the substitutions) and RTÉ's match page (starting XIs and both
// benches with numbers): they agree. Wikipedia has no article for the match.
// Goals and minutes: ESPN (scoreboard, report) and RTÉ agree on all seven.
// Set-ups: the Irish Times match report (David Hytner), ESPN's commentary
// (the last goals only) and Transfermarkt (checked by the user):
// - Gakpo 43': Robertson ("Robertson's through-ball", Irish Times; Transfermarkt).
// - Núñez 47': Elliott (Irish Times "hammered it back across"; Transfermarkt).
// - Gakpo 50': Salah (Irish Times "following a Salah move"; Transfermarkt).
// - Salah 66': no assist (Transfermarkt; the Irish Times says "Núñez playing
//   in Salah").
// - Núñez 75': Henderson's cross (Irish Times, Transfermarkt).
// - Salah 83': Firmino (ESPN commentary, Transfermarkt).
// - Firmino 88': Salah's through ball (ESPN commentary, Transfermarkt).

import type { Match } from "../types";

export const liverpool2023: Match = {
  id: "2023-03-05-pl-liv-mun",
  pool: "daily",
  competitionId: "pl",
  competition: "Premier League",
  date: "2023-03-05",
  venue: "Anfield, Liverpool",
  // ESPN: Liverpool's "biggest-ever competitive win against Manchester
  // United". Approved by the user.
  hint: "Liverpool's record win over Manchester United.",
  // difficulty-rater, approved by the user 2026-12-05 (medium).
  difficultyRating: { fame: 2, score: 1, scorers: 2 },
  homeTeam: {
    id: "liv",
    name: "Liverpool",
    colors: { primary: "#c8102e", secondary: "#ffffff" },
    players: [
      { id: "alisson", name: "Alisson Becker", number: 1 },
      { id: "alexander-arnold", name: "Trent Alexander-Arnold", number: 66 },
      { id: "konate", name: "Ibrahima Konaté", number: 5 },
      { id: "van-dijk", name: "Virgil van Dijk", number: 4 },
      { id: "robertson", name: "Andy Robertson", number: 26 },
      { id: "elliott", name: "Harvey Elliott", number: 19 },
      { id: "fabinho", name: "Fabinho", number: 3 },
      { id: "henderson", name: "Jordan Henderson", number: 14 },
      { id: "salah", name: "Mohamed Salah", number: 11 },
      { id: "gakpo", name: "Cody Gakpo", number: 18 },
      { id: "nunez", name: "Darwin Núñez", number: 27 },
      { id: "bajcetic", name: "Stefan Bajčetić", number: 43, sub: true },
      { id: "firmino", name: "Roberto Firmino", number: 9, sub: true },
      { id: "jota", name: "Diogo Jota", number: 20, sub: true },
      { id: "milner", name: "James Milner", number: 7, sub: true },
      { id: "c-jones", name: "Curtis Jones", number: 17, sub: true },
      { id: "tsimikas", name: "Kostas Tsimikas", number: 21, sub: true },
      { id: "carvalho", name: "Fábio Carvalho", number: 28, sub: true },
      { id: "matip", name: "Joël Matip", number: 32, sub: true },
      { id: "kelleher", name: "Caoimhín Kelleher", number: 62, sub: true },
    ],
  },
  awayTeam: {
    id: "mun",
    name: "Manchester United",
    colors: { primary: "#da291c", secondary: "#000000" },
    players: [
      { id: "de-gea", name: "David de Gea", number: 1 },
      { id: "dalot", name: "Diogo Dalot", number: 20 },
      { id: "varane", name: "Raphaël Varane", number: 19 },
      { id: "l-martinez", name: "Lisandro Martínez", number: 6 },
      { id: "shaw", name: "Luke Shaw", number: 23 },
      { id: "casemiro", name: "Casemiro", number: 18 },
      { id: "fred", name: "Fred", number: 17 },
      { id: "antony", name: "Antony", number: 21 },
      { id: "b-fernandes", name: "Bruno Fernandes", number: 8 },
      { id: "weghorst", name: "Wout Weghorst", number: 27 },
      { id: "rashford", name: "Marcus Rashford", number: 10 },
      { id: "garnacho", name: "Alejandro Garnacho", number: 49, sub: true },
      { id: "mctominay", name: "Scott McTominay", number: 39, sub: true },
      { id: "malacia", name: "Tyrell Malacia", number: 12, sub: true },
      { id: "sabitzer", name: "Marcel Sabitzer", number: 15, sub: true },
      { id: "elanga", name: "Anthony Elanga", number: 36, sub: true },
      { id: "heaton", name: "Tom Heaton", number: 22, sub: true },
      { id: "sancho", name: "Jadon Sancho", number: 25, sub: true },
      { id: "wan-bissaka", name: "Aaron Wan-Bissaka", number: 29, sub: true },
      { id: "maguire", name: "Harry Maguire", number: 5, sub: true },
    ],
  },
  finalScore: { home: 7, away: 0 },
  events: [
    // Robertson's through-ball (Irish Times).
    { type: "goal", team: "home", minute: 43, extra: 0, scorer: "gakpo", assist: "robertson", ownGoal: false },
    // Elliott's ball back across (Irish Times).
    { type: "goal", team: "home", minute: 47, extra: 0, scorer: "nunez", assist: "elliott", ownGoal: false },
    // Salah (Irish Times "following a Salah move"; Transfermarkt).
    { type: "goal", team: "home", minute: 50, extra: 0, scorer: "gakpo", assist: "salah", ownGoal: false },
    // No assist (Transfermarkt); the Irish Times says Núñez played him in.
    { type: "goal", team: "home", minute: 66, extra: 0, scorer: "salah", assist: null, ownGoal: false },
    // A header from Henderson's cross (Irish Times).
    { type: "goal", team: "home", minute: 75, extra: 0, scorer: "nunez", assist: "henderson", ownGoal: false },
    // Firmino (ESPN commentary, Transfermarkt).
    { type: "goal", team: "home", minute: 83, extra: 0, scorer: "salah", assist: "firmino", ownGoal: false },
    // Salah's through ball (ESPN commentary).
    { type: "goal", team: "home", minute: 88, extra: 0, scorer: "firmino", assist: "salah", ownGoal: false },
  ],
};
