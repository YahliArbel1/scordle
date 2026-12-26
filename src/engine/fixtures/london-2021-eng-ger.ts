// UEFA Euro 2020, round of 16: England 2–0 Germany. UEFA: "a famous victory
// against Germany", "the first EURO knockout match England have won without
// the aid of a penalty shoot-out", and Löw's "final game at the Germany
// helm".
//
// Checked against Wikipedia "UEFA Euro 2020 knockout stage" (line-up box
// quoted), ESPN (gameId 560302) and UEFA.com's match report: all agree on
// both starting XIs, shirt numbers, the used substitutes and the goals.
// - 86' Kane: "stooped to head home Grealish's cross" (UEFA).
// Uncertain:
// - Shaw's assist for Sterling: UEFA says Kane and Grealish "worked Luke
//   Shaw into a crossing position" before Sterling scored; no source names
//   Shaw as the assister outright.
// - Grealish's assist: UEFA only (Wikipedia and ESPN name no assists).
// - Unused substitutes: ESPN only.

import type { Match } from "../types";

export const london2021EngGer: Match = {
  id: "2021-06-29-euro-r16-eng-ger",
  competitionId: "euro",
  competition: "UEFA European Championship — Round of 16",
  date: "2021-06-29",
  venue: "Wembley Stadium, London",
  // UEFA: Löw's "final game at the Germany helm". Approved by the user.
  hint: "Joachim Löw's last match in charge of Germany.",
  // difficulty-rater proposed 2/2/1 (easy); the user chose medium, so score
  // 3 (2–0 itself isn't a famous score). Approved 2026-12-26 (medium).
  difficultyRating: { fame: 2, score: 3, scorers: 1 },
  homeTeam: {
    id: "eng",
    name: "England",
    colors: { primary: "#ffffff", secondary: "#1d2c5e" },
    players: [
      { id: "pickford", name: "Jordan Pickford", number: 1 },
      { id: "walker", name: "Kyle Walker", number: 2 },
      { id: "maguire", name: "Harry Maguire", number: 6 },
      { id: "stones", name: "John Stones", number: 5 },
      { id: "trippier", name: "Kieran Trippier", number: 12 },
      { id: "phillips", name: "Kalvin Phillips", number: 14 },
      { id: "rice", name: "Declan Rice", number: 4 },
      { id: "shaw", name: "Luke Shaw", number: 3 },
      { id: "saka", name: "Bukayo Saka", number: 25 },
      { id: "sterling", name: "Raheem Sterling", number: 10 },
      { id: "kane", name: "Harry Kane", number: 9 },
      { id: "grealish", name: "Jack Grealish", number: 7, sub: true },
      { id: "j-henderson", name: "Jordan Henderson", number: 8, sub: true },
      { id: "bellingham", name: "Jude Bellingham", number: 26, sub: true },
      { id: "rashford", name: "Marcus Rashford", number: 11, sub: true },
      { id: "johnstone", name: "Sam Johnstone", number: 23, sub: true },
      { id: "foden", name: "Phil Foden", number: 20, sub: true },
      { id: "coady", name: "Conor Coady", number: 16, sub: true },
      { id: "mount", name: "Mason Mount", number: 19, sub: true },
      { id: "ramsdale", name: "Aaron Ramsdale", number: 13, sub: true },
      { id: "mings", name: "Tyrone Mings", number: 15, sub: true },
      { id: "sancho", name: "Jadon Sancho", number: 17, sub: true },
      { id: "james", name: "Reece James", number: 24, sub: true },
    ],
  },
  awayTeam: {
    id: "ger",
    name: "Germany",
    colors: { primary: "#ffffff", secondary: "#000000" },
    players: [
      { id: "neuer", name: "Manuel Neuer", number: 1 },
      { id: "ginter", name: "Matthias Ginter", number: 4 },
      { id: "hummels", name: "Mats Hummels", number: 5 },
      { id: "rudiger", name: "Antonio Rüdiger", number: 2 },
      { id: "kimmich", name: "Joshua Kimmich", number: 6 },
      { id: "goretzka", name: "Leon Goretzka", number: 18 },
      { id: "kroos", name: "Toni Kroos", number: 8 },
      { id: "gosens", name: "Robin Gosens", number: 20 },
      { id: "havertz", name: "Kai Havertz", number: 7 },
      { id: "muller", name: "Thomas Müller", number: 25 },
      { id: "werner", name: "Timo Werner", number: 11 },
      { id: "gnabry", name: "Serge Gnabry", number: 10, sub: true },
      { id: "can", name: "Emre Can", number: 23, sub: true },
      { id: "sane", name: "Leroy Sané", number: 19, sub: true },
      { id: "musiala", name: "Jamal Musiala", number: 14, sub: true },
      { id: "gundogan", name: "İlkay Gündoğan", number: 21, sub: true },
      { id: "sule", name: "Niklas Süle", number: 15, sub: true },
      { id: "halstenberg", name: "Marcel Halstenberg", number: 3, sub: true },
      { id: "leno", name: "Bernd Leno", number: 12, sub: true },
      { id: "neuhaus", name: "Florian Neuhaus", number: 17, sub: true },
      { id: "koch", name: "Robin Koch", number: 24, sub: true },
      { id: "trapp", name: "Kevin Trapp", number: 22, sub: true },
      { id: "volland", name: "Kevin Volland", number: 9, sub: true },
    ],
  },
  finalScore: { home: 2, away: 0 },
  events: [
    // From Shaw's crossing position (UEFA).
    { type: "goal", team: "home", minute: 75, extra: 0, scorer: "sterling", assist: "shaw", ownGoal: false },
    // Header from Grealish's cross (UEFA).
    { type: "goal", team: "home", minute: 86, extra: 0, scorer: "kane", assist: "grealish", ownGoal: false },
  ],
};
