// UEFA Euro 2024, round of 16: England 2–1 Slovakia, after extra time.
// ESPN: "England saved by Bellingham heroics"; Sky Sports: England "were 86
// seconds away from an embarrassing Euro 2024 exit".
//
// Checked against Wikipedia "UEFA Euro 2024 knockout stage" (line-up box
// quoted), ESPN (gameId 703933) and UEFA.com's match report: all agree on
// both starting XIs, shirt numbers, the used substitutes, extra time (no
// shootout) and the goals.
// - 90+5' Bellingham: overhead kick (UEFA, ESPN); UEFA: "Bellingham met
//   Guéhi's flick".
// - 91' Kane: header; UEFA: "after Ivan Toney had headed the ball into the
//   goalmouth".
// Uncertain:
// - Assists: UEFA describes the build-up but doesn't say "assist"; search
//   results (pages not read) credit Toney and Guéhi. Strelec's pass for
//   Schranz: UEFA, and Sky Sports read only through a summary.
// - Unused substitutes: ESPN only, with initials; full names where certain,
//   the rest as printed.
// - ESPN names the stadium "VELTINS-Arena"; Wikipedia "Arena AufSchalke".
// - Slovakia's colours are new to the game (white/blue).

import type { Match } from "../types";

export const gelsenkirchen2024: Match = {
  id: "2024-06-30-euro-r16-eng-svk",
  competitionId: "euro",
  competition: "UEFA European Championship — Round of 16",
  date: "2024-06-30",
  venue: "Arena AufSchalke, Gelsenkirchen",
  // UEFA, ESPN: Bellingham's overhead kick; Sky Sports: England "were 86
  // seconds away from" going out. Approved by the user.
  hint: "Bellingham's overhead kick saves England at the very end.",
  // difficulty-rater, approved by the user 2026-12-26 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 1 },
  homeTeam: {
    id: "eng",
    name: "England",
    colors: { primary: "#ffffff", secondary: "#1d2c5e" },
    players: [
      { id: "pickford", name: "Jordan Pickford", number: 1 },
      { id: "walker", name: "Kyle Walker", number: 2 },
      { id: "stones", name: "John Stones", number: 5 },
      { id: "guehi", name: "Marc Guéhi", number: 6 },
      { id: "trippier", name: "Kieran Trippier", number: 12 },
      { id: "mainoo", name: "Kobbie Mainoo", number: 26 },
      { id: "rice", name: "Declan Rice", number: 4 },
      { id: "saka", name: "Bukayo Saka", number: 7 },
      { id: "bellingham", name: "Jude Bellingham", number: 10 },
      { id: "foden", name: "Phil Foden", number: 11 },
      { id: "kane", name: "Harry Kane", number: 9 },
      { id: "palmer", name: "Cole Palmer", number: 24, sub: true },
      { id: "eze", name: "Eberechi Eze", number: 21, sub: true },
      { id: "toney", name: "Ivan Toney", number: 17, sub: true },
      { id: "gallagher", name: "Conor Gallagher", number: 16, sub: true },
      { id: "konsa", name: "Ezri Konsa", number: 14, sub: true },
      { id: "dunk", name: "Lewis Dunk", number: 15, sub: true },
      { id: "wharton", name: "Adam Wharton", number: 25, sub: true },
      { id: "ramsdale", name: "Aaron Ramsdale", number: 13, sub: true },
      { id: "d-henderson", name: "Dean Henderson", number: 23, sub: true },
      { id: "alexander-arnold", name: "Trent Alexander-Arnold", number: 8, sub: true },
      { id: "gordon", name: "Anthony Gordon", number: 18, sub: true },
      { id: "gomez", name: "Joe Gomez", number: 22, sub: true },
      { id: "shaw", name: "Luke Shaw", number: 3, sub: true },
      { id: "bowen", name: "Jarrod Bowen", number: 20, sub: true },
      { id: "watkins", name: "Ollie Watkins", number: 19, sub: true },
    ],
  },
  awayTeam: {
    id: "svk",
    name: "Slovakia",
    colors: { primary: "#ffffff", secondary: "#0b4ea2" },
    players: [
      { id: "dubravka", name: "Martin Dúbravka", number: 1 },
      { id: "pekarik", name: "Peter Pekarík", number: 2 },
      { id: "vavro", name: "Denis Vavro", number: 3 },
      { id: "skriniar", name: "Milan Škriniar", number: 14 },
      { id: "hancko", name: "Dávid Hancko", number: 16 },
      { id: "kucka", name: "Juraj Kucka", number: 19 },
      { id: "lobotka", name: "Stanislav Lobotka", number: 22 },
      { id: "duda", name: "Ondrej Duda", number: 8 },
      { id: "schranz", name: "Ivan Schranz", number: 26 },
      { id: "strelec", name: "David Strelec", number: 18 },
      { id: "haraslin", name: "Lukáš Haraslín", number: 17 },
      { id: "suslov", name: "Tomáš Suslov", number: 7, sub: true },
      { id: "bozenik", name: "Róbert Boženík", number: 9, sub: true },
      { id: "benes", name: "László Bénes", number: 11, sub: true },
      { id: "bero", name: "Matúš Bero", number: 21, sub: true },
      { id: "gyomber", name: "Norbert Gyömbér", number: 6, sub: true },
      { id: "tupta", name: "Ľubomír Tupta", number: 10, sub: true },
      { id: "kosa", name: "S. Kósa", number: 25, sub: true },
      { id: "duris", name: "Dávid Ďuriš", number: 20, sub: true },
      { id: "de-marco", name: "Vernon De Marco", number: 15, sub: true },
      { id: "hrosovsky", name: "Patrik Hrošovský", number: 13, sub: true },
      { id: "obert", name: "Adam Obert", number: 4, sub: true },
      { id: "rodak", name: "Marek Rodák", number: 12, sub: true },
      { id: "rigo", name: "T. Rigo", number: 5, sub: true },
      { id: "sauer", name: "Leo Sauer", number: 24, sub: true },
      { id: "ravas", name: "Henrich Ravas", number: 23, sub: true },
    ],
  },
  finalScore: { home: 2, away: 1 },
  extraTime: true,
  events: [
    // Strelec's pass (UEFA).
    { type: "goal", team: "away", minute: 25, extra: 0, scorer: "schranz", assist: "strelec", ownGoal: false },
    // Overhead kick from Guéhi's flick (UEFA).
    { type: "goal", team: "home", minute: 90, extra: 5, scorer: "bellingham", assist: "guehi", ownGoal: false },
    // Header after Toney headed the ball into the goalmouth (UEFA).
    { type: "goal", team: "home", minute: 91, extra: 0, scorer: "kane", assist: "toney", ownGoal: false },
  ],
};
