// 2022 FIFA World Cup, quarter-final: England 1–2 France. ESPN: "France
// beat England after late Kane penalty miss"; Kane's first penalty put him
// level with Wayne Rooney as England's all-time top scorer (Wikipedia, The
// FA).
//
// Checked against Wikipedia "2022 FIFA World Cup knockout stage" (line-up
// box quoted), ESPN (gameId 633846) and The FA's match report: all agree on
// both starting XIs, shirt numbers, the substitutions, the full benches and
// the goals.
// - 17' Tchouaméni: from outside the area; no assist named (The FA says he
//   received the ball from Griezmann in the build-up).
// - 54' Kane: penalty, after Tchouaméni brought down Saka (all three).
// - 78' Giroud: header from Griezmann's cross (all three).
// - Kane's second penalty, awarded after a VAR review, went over the bar
//   (all three).
// Uncertain:
// - The FA's report header also lists a Maguire goal at 90'; its own
//   line-up list, Wikipedia and ESPN don't (ESPN: Maguire hit the post).
// - The FA gives the city as Doha; Wikipedia and ESPN Al Khor.

import type { Match } from "../types";

export const alKhor2022: Match = {
  id: "2022-12-10-wc-qf-eng-fra",
  competitionId: "wc",
  competition: "FIFA World Cup — Quarter-final",
  date: "2022-12-10",
  venue: "Al Bayt Stadium, Al Khor",
  // Kane's second penalty went over the bar (Wikipedia, ESPN, The FA).
  // Approved by the user.
  hint: "Kane sends a late penalty over the bar.",
  // difficulty-rater, approved by the user 2026-12-26 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "eng",
    name: "England",
    colors: { primary: "#ffffff", secondary: "#1d2c5e" },
    players: [
      { id: "pickford", name: "Jordan Pickford", number: 1 },
      { id: "walker", name: "Kyle Walker", number: 2 },
      { id: "stones", name: "John Stones", number: 5 },
      { id: "maguire", name: "Harry Maguire", number: 6 },
      { id: "shaw", name: "Luke Shaw", number: 3 },
      { id: "rice", name: "Declan Rice", number: 4 },
      { id: "j-henderson", name: "Jordan Henderson", number: 8 },
      { id: "bellingham", name: "Jude Bellingham", number: 22 },
      { id: "saka", name: "Bukayo Saka", number: 17 },
      { id: "kane", name: "Harry Kane", number: 9 },
      { id: "foden", name: "Phil Foden", number: 20 },
      { id: "mount", name: "Mason Mount", number: 19, sub: true },
      { id: "sterling", name: "Raheem Sterling", number: 10, sub: true },
      { id: "rashford", name: "Marcus Rashford", number: 11, sub: true },
      { id: "grealish", name: "Jack Grealish", number: 7, sub: true },
      { id: "ramsdale", name: "Aaron Ramsdale", number: 23, sub: true },
      { id: "gallagher", name: "Conor Gallagher", number: 26, sub: true },
      { id: "alexander-arnold", name: "Trent Alexander-Arnold", number: 18, sub: true },
      { id: "maddison", name: "James Maddison", number: 25, sub: true },
      { id: "pope", name: "Nick Pope", number: 13, sub: true },
      { id: "coady", name: "Conor Coady", number: 16, sub: true },
      { id: "wilson", name: "Callum Wilson", number: 24, sub: true },
      { id: "dier", name: "Eric Dier", number: 15, sub: true },
      { id: "phillips", name: "Kalvin Phillips", number: 14, sub: true },
      { id: "trippier", name: "Kieran Trippier", number: 12, sub: true },
    ],
  },
  awayTeam: {
    id: "fra",
    name: "France",
    colors: { primary: "#002654", secondary: "#ffffff" },
    players: [
      { id: "lloris", name: "Hugo Lloris", number: 1 },
      { id: "kounde", name: "Jules Koundé", number: 5 },
      { id: "varane", name: "Raphaël Varane", number: 4 },
      { id: "upamecano", name: "Dayot Upamecano", number: 18 },
      { id: "t-hernandez", name: "Théo Hernandez", number: 22 },
      { id: "tchouameni", name: "Aurélien Tchouaméni", number: 8 },
      { id: "rabiot", name: "Adrien Rabiot", number: 14 },
      { id: "dembele", name: "Ousmane Dembélé", number: 11 },
      { id: "griezmann", name: "Antoine Griezmann", number: 7 },
      { id: "mbappe", name: "Kylian Mbappé", number: 10 },
      { id: "giroud", name: "Olivier Giroud", number: 9 },
      { id: "coman", name: "Kingsley Coman", number: 20, sub: true },
      { id: "fofana", name: "Wesley Fofana", number: 13, sub: true },
      { id: "mandanda", name: "Steve Mandanda", number: 16, sub: true },
      { id: "kolo-muani", name: "Randal Kolo Muani", number: 12, sub: true },
      { id: "veretout", name: "Jordan Veretout", number: 15, sub: true },
      { id: "guendouzi", name: "Matteo Guendouzi", number: 6, sub: true },
      { id: "pavard", name: "Benjamin Pavard", number: 2, sub: true },
      { id: "saliba", name: "William Saliba", number: 17, sub: true },
      { id: "konate", name: "Ibrahima Konaté", number: 24, sub: true },
      { id: "disasi", name: "Axel Disasi", number: 3, sub: true },
      { id: "thuram", name: "Marcus Thuram", number: 26, sub: true },
      { id: "areola", name: "Alphonse Areola", number: 23, sub: true },
      { id: "camavinga", name: "Eduardo Camavinga", number: 25, sub: true },
    ],
  },
  finalScore: { home: 1, away: 2 },
  events: [
    { type: "goal", team: "away", minute: 17, extra: 0, scorer: "tchouameni", assist: null, ownGoal: false },
    // Penalty, after Tchouaméni brought down Saka.
    { type: "goal", team: "home", minute: 54, extra: 0, scorer: "kane", assist: null, ownGoal: false, kind: "penalty" },
    // Header from Griezmann's cross (Wikipedia, ESPN, The FA).
    { type: "goal", team: "away", minute: 78, extra: 0, scorer: "giroud", assist: "griezmann", ownGoal: false },
  ],
};
