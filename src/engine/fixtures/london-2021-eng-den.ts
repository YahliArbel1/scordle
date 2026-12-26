// UEFA Euro 2020 semi-final: England 2–1 Denmark, after extra time. ESPN:
// England reached their "first major tournament final since beating West
// Germany at the 1966 World Cup".
//
// Checked against Wikipedia "UEFA Euro 2020 knockout stage" (line-up box
// quoted) and ESPN (gameId 560295): both agree on both starting XIs, shirt
// numbers, the used substitutes, extra time (no shootout) and the goals.
// - 39' Kjær own goal: he "slid to block a Saka cross" (ESPN).
// - 104' Kane: Schmeichel saved his penalty and Kane "knocked in the
//   rebound" (ESPN), so the goal is not a penalty.
// Uncertain:
// - Damsgaard's goal as a direct free kick: ESPN only (Wikipedia's box gives
//   only the minute).
// - Unused substitutes: ESPN only, with initials; full names are the
//   players' usual names.
// - Trippier on: 105' (ESPN) or 106' (Wikipedia).
// - Denmark's colours are new to the game (red/white).

import type { Match } from "../types";

export const london2021EngDen: Match = {
  id: "2021-07-07-euro-sf-eng-den",
  competitionId: "euro",
  competition: "UEFA European Championship — Semi-final",
  date: "2021-07-07",
  venue: "Wembley Stadium, London",
  // ESPN: England's "first major tournament final since beating West Germany
  // at the 1966 World Cup". Approved by the user.
  hint: "England reach their first major final since 1966.",
  // difficulty-rater, approved by the user 2026-12-26 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 3 },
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
      { id: "phillips", name: "Kalvin Phillips", number: 14 },
      { id: "rice", name: "Declan Rice", number: 4 },
      { id: "saka", name: "Bukayo Saka", number: 25 },
      { id: "mount", name: "Mason Mount", number: 19 },
      { id: "sterling", name: "Raheem Sterling", number: 10 },
      { id: "kane", name: "Harry Kane", number: 9 },
      { id: "grealish", name: "Jack Grealish", number: 7, sub: true },
      { id: "j-henderson", name: "Jordan Henderson", number: 8, sub: true },
      { id: "foden", name: "Phil Foden", number: 20, sub: true },
      { id: "trippier", name: "Kieran Trippier", number: 12, sub: true },
      { id: "coady", name: "Conor Coady", number: 16, sub: true },
      { id: "bellingham", name: "Jude Bellingham", number: 26, sub: true },
      { id: "sancho", name: "Jadon Sancho", number: 17, sub: true },
      { id: "johnstone", name: "Sam Johnstone", number: 23, sub: true },
      { id: "james", name: "Reece James", number: 24, sub: true },
      { id: "ramsdale", name: "Aaron Ramsdale", number: 13, sub: true },
      { id: "rashford", name: "Marcus Rashford", number: 11, sub: true },
      { id: "mings", name: "Tyrone Mings", number: 15, sub: true },
    ],
  },
  awayTeam: {
    id: "den",
    name: "Denmark",
    colors: { primary: "#c60c30", secondary: "#ffffff" },
    players: [
      { id: "schmeichel", name: "Kasper Schmeichel", number: 1 },
      { id: "christensen", name: "Andreas Christensen", number: 6 },
      { id: "kjaer", name: "Simon Kjær", number: 4 },
      { id: "vestergaard", name: "Jannik Vestergaard", number: 3 },
      { id: "stryger-larsen", name: "Jens Stryger Larsen", number: 17 },
      { id: "maehle", name: "Joakim Mæhle", number: 5 },
      { id: "hojbjerg", name: "Pierre-Emile Højbjerg", number: 23 },
      { id: "delaney", name: "Thomas Delaney", number: 8 },
      { id: "braithwaite", name: "Martin Braithwaite", number: 9 },
      { id: "dolberg", name: "Kasper Dolberg", number: 12 },
      { id: "damsgaard", name: "Mikkel Damsgaard", number: 14 },
      { id: "norgaard", name: "Christian Nørgaard", number: 15, sub: true },
      { id: "poulsen", name: "Yussuf Poulsen", number: 20, sub: true },
      { id: "wass", name: "Daniel Wass", number: 18, sub: true },
      { id: "andersen", name: "Joachim Andersen", number: 2, sub: true },
      { id: "jensen", name: "Mathias Jensen", number: 24, sub: true },
      { id: "wind", name: "Jonas Wind", number: 19, sub: true },
      { id: "cornelius", name: "Andreas Cornelius", number: 21, sub: true },
      { id: "lossl", name: "Jonas Lössl", number: 16, sub: true },
      { id: "skov-olsen", name: "Andreas Skov Olsen", number: 11, sub: true },
      { id: "skov", name: "Robert Skov", number: 7, sub: true },
      { id: "jorgensen", name: "Mathias Jørgensen", number: 13, sub: true },
      { id: "ronnow", name: "Frederik Rønnow", number: 22, sub: true },
    ],
  },
  finalScore: { home: 2, away: 1 },
  extraTime: true,
  events: [
    // Free kick (ESPN).
    { type: "goal", team: "away", minute: 30, extra: 0, scorer: "damsgaard", assist: null, ownGoal: false, kind: "free-kick" },
    // Kjær's own goal, blocking Saka's cross (ESPN).
    { type: "goal", team: "home", minute: 39, extra: 0, scorer: "kjaer", assist: null, ownGoal: true },
    // Rebound after Schmeichel saved Kane's penalty (ESPN): not a penalty goal.
    { type: "goal", team: "home", minute: 104, extra: 0, scorer: "kane", assist: null, ownGoal: false },
  ],
};
