// UEFA Euro 2024 semi-final: Netherlands 1–2 England. The FA: Watkins's
// late winner sent England to Berlin, "a first major final on foreign soil".
//
// Checked against Wikipedia "UEFA Euro 2024 knockout stage" (line-up box
// quoted), ESPN (gameId 703944) and The FA's match centre: all agree on both
// starting XIs, shirt numbers, the substitutions, the full benches and the
// goals.
// - 7' Simons: after robbing Rice of the ball (The FA); no assist.
// - 18' Kane: penalty, after Dumfries's late challenge, given on a VAR
//   review (The FA).
// - 90' Watkins: "picked out by fellow substitute Cole Palmer" (The FA).
// Uncertain:
// - Palmer's assist: The FA only (Wikipedia and ESPN name no assists).
// - Watkins's goal: 90' (Wikipedia, ESPN, The FA) or "91st-minute"
//   (Reuters on ESPN).
// - Stadium: "Signal Iduna Park" (ESPN, The FA; the user chose it);
//   Wikipedia "Westfalenstadion".

import type { Match } from "../types";

export const dortmund2024: Match = {
  id: "2024-07-10-euro-sf-ned-eng",
  competitionId: "euro",
  competition: "UEFA European Championship — Semi-final",
  date: "2024-07-10",
  venue: "Signal Iduna Park, Dortmund",
  // The FA: substitute Watkins's winner sent England to Berlin. Approved by
  // the user.
  hint: "A late winner from the bench sends England to Berlin to the final.",
  // difficulty-rater, approved by the user 2026-12-26 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "ned",
    name: "Netherlands",
    colors: { primary: "#f36c21", secondary: "#ffffff" },
    players: [
      { id: "verbruggen", name: "Bart Verbruggen", number: 1 },
      { id: "dumfries", name: "Denzel Dumfries", number: 22 },
      { id: "de-vrij", name: "Stefan de Vrij", number: 6 },
      { id: "van-dijk", name: "Virgil van Dijk", number: 4 },
      { id: "ake", name: "Nathan Aké", number: 5 },
      { id: "schouten", name: "Jerdy Schouten", number: 24 },
      { id: "simons", name: "Xavi Simons", number: 7 },
      { id: "reijnders", name: "Tijjani Reijnders", number: 14 },
      { id: "malen", name: "Donyell Malen", number: 18 },
      { id: "depay", name: "Memphis Depay", number: 10 },
      { id: "gakpo", name: "Cody Gakpo", number: 11 },
      { id: "veerman", name: "Joey Veerman", number: 16, sub: true },
      { id: "weghorst", name: "Wout Weghorst", number: 9, sub: true },
      { id: "brobbey", name: "Brian Brobbey", number: 19, sub: true },
      { id: "zirkzee", name: "Joshua Zirkzee", number: 21, sub: true },
      { id: "bijlow", name: "Justin Bijlow", number: 13, sub: true },
      { id: "flekken", name: "Mark Flekken", number: 23, sub: true },
      { id: "geertruida", name: "Lutsharel Geertruida", number: 2, sub: true },
      { id: "de-ligt", name: "Matthijs de Ligt", number: 3, sub: true },
      { id: "wijnaldum", name: "Georginio Wijnaldum", number: 8, sub: true },
      { id: "frimpong", name: "Jeremie Frimpong", number: 12, sub: true },
      { id: "van-de-ven", name: "Micky van de Ven", number: 15, sub: true },
      { id: "blind", name: "Daley Blind", number: 17, sub: true },
      { id: "maatsen", name: "Ian Maatsen", number: 20, sub: true },
      { id: "bergwijn", name: "Steven Bergwijn", number: 25, sub: true },
      { id: "gravenberch", name: "Ryan Gravenberch", number: 26, sub: true },
    ],
  },
  awayTeam: {
    id: "eng",
    name: "England",
    colors: { primary: "#ffffff", secondary: "#1d2c5e" },
    players: [
      { id: "pickford", name: "Jordan Pickford", number: 1 },
      { id: "walker", name: "Kyle Walker", number: 2 },
      { id: "stones", name: "John Stones", number: 5 },
      { id: "guehi", name: "Marc Guéhi", number: 6 },
      { id: "saka", name: "Bukayo Saka", number: 7 },
      { id: "mainoo", name: "Kobbie Mainoo", number: 26 },
      { id: "rice", name: "Declan Rice", number: 4 },
      { id: "trippier", name: "Kieran Trippier", number: 12 },
      { id: "foden", name: "Phil Foden", number: 11 },
      { id: "bellingham", name: "Jude Bellingham", number: 10 },
      { id: "kane", name: "Harry Kane", number: 9 },
      { id: "shaw", name: "Luke Shaw", number: 3, sub: true },
      { id: "palmer", name: "Cole Palmer", number: 24, sub: true },
      { id: "watkins", name: "Ollie Watkins", number: 19, sub: true },
      { id: "konsa", name: "Ezri Konsa", number: 14, sub: true },
      { id: "gallagher", name: "Conor Gallagher", number: 16, sub: true },
      { id: "ramsdale", name: "Aaron Ramsdale", number: 13, sub: true },
      { id: "d-henderson", name: "Dean Henderson", number: 23, sub: true },
      { id: "alexander-arnold", name: "Trent Alexander-Arnold", number: 8, sub: true },
      { id: "dunk", name: "Lewis Dunk", number: 15, sub: true },
      { id: "toney", name: "Ivan Toney", number: 17, sub: true },
      { id: "gordon", name: "Anthony Gordon", number: 18, sub: true },
      { id: "bowen", name: "Jarrod Bowen", number: 20, sub: true },
      { id: "eze", name: "Eberechi Eze", number: 21, sub: true },
      { id: "gomez", name: "Joe Gomez", number: 22, sub: true },
      { id: "wharton", name: "Adam Wharton", number: 25, sub: true },
    ],
  },
  finalScore: { home: 1, away: 2 },
  events: [
    { type: "goal", team: "home", minute: 7, extra: 0, scorer: "simons", assist: null, ownGoal: false },
    // Penalty after Dumfries's challenge (Wikipedia, ESPN, The FA).
    { type: "goal", team: "away", minute: 18, extra: 0, scorer: "kane", assist: null, ownGoal: false, kind: "penalty" },
    // Palmer picked him out (The FA).
    { type: "goal", team: "away", minute: 90, extra: 0, scorer: "watkins", assist: "palmer", ownGoal: false },
  ],
};
