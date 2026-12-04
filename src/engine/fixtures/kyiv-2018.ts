// 2018 UEFA Champions League final: Real Madrid 3–1 Liverpool. Bale came
// off the bench to score twice, one an overhead kick.
//
// Checked against Wikipedia "2018 UEFA Champions League final" (the Details
// box and the match summary) and ESPN (gameId 510387, line-ups, report and
// commentary): both agree on both starting XIs, both benches (used and
// unused) and shirt numbers. Set-ups also checked against Sports Mole and
// TNT Sports' report:
// - Benzema: from Karius's throw (Wikipedia, ESPN). No assist.
// - Mané: from Lovren's headed knock-down after a corner (Wikipedia, ESPN,
//   Sports Mole, TNT).
// - Bale's overhead kick: from Marcelo's cross (Wikipedia, Sports Mole).
// Bale's long shot: "Assisted by Marcelo" in ESPN's commentary and
// Transfermarkt (checked by the user); Wikipedia, Sports Mole and TNT name
// no one.
// Uncertain:
// - Bale's overhead kick: 64' (ESPN, Sports Mole, TNT's key moments) or 63'
//   (Wikipedia, TNT's header). 64, by the majority.

import type { Match } from "../types";

export const kyiv2018: Match = {
  id: "2018-05-26-ucl-final-rma-liv",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Final",
  date: "2018-05-26",
  venue: "NSC Olimpiyskiy Stadium, Kyiv",
  // Wikipedia ("bicycle kick"), ESPN ("overhead kick"). Approved by the user.
  hint: "Bale's bicycle kick in Kyiv.",
  // difficulty-rater, approved by the user 2026-12-05 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 1 },
  homeTeam: {
    id: "rma",
    name: "Real Madrid",
    colors: { primary: "#ffffff", secondary: "#00529f" },
    players: [
      { id: "navas", name: "Keylor Navas", number: 1 },
      { id: "carvajal", name: "Dani Carvajal", number: 2 },
      { id: "varane", name: "Raphaël Varane", number: 5 },
      { id: "ramos", name: "Sergio Ramos", number: 4 },
      { id: "marcelo", name: "Marcelo", number: 12 },
      { id: "casemiro", name: "Casemiro", number: 14 },
      { id: "modric", name: "Luka Modrić", number: 10 },
      { id: "kroos", name: "Toni Kroos", number: 8 },
      { id: "isco", name: "Isco", number: 22 },
      { id: "benzema", name: "Karim Benzema", number: 9 },
      { id: "ronaldo", name: "Cristiano Ronaldo", number: 7 },
      { id: "nacho", name: "Nacho", number: 6, sub: true },
      { id: "bale", name: "Gareth Bale", number: 11, sub: true },
      { id: "asensio", name: "Marco Asensio", number: 20, sub: true },
      { id: "casilla", name: "Kiko Casilla", number: 13, sub: true },
      { id: "t-hernandez", name: "Théo Hernández", number: 15, sub: true },
      { id: "kovacic", name: "Mateo Kovačić", number: 23, sub: true },
      { id: "vazquez", name: "Lucas Vázquez", number: 17, sub: true },
    ],
  },
  awayTeam: {
    id: "liv",
    name: "Liverpool",
    colors: { primary: "#c8102e", secondary: "#ffffff" },
    players: [
      { id: "karius", name: "Loris Karius", number: 1 },
      { id: "alexander-arnold", name: "Trent Alexander-Arnold", number: 66 },
      { id: "lovren", name: "Dejan Lovren", number: 6 },
      { id: "van-dijk", name: "Virgil van Dijk", number: 4 },
      { id: "robertson", name: "Andy Robertson", number: 26 },
      { id: "milner", name: "James Milner", number: 7 },
      { id: "henderson", name: "Jordan Henderson", number: 14 },
      { id: "wijnaldum", name: "Georginio Wijnaldum", number: 5 },
      { id: "salah", name: "Mohamed Salah", number: 11 },
      { id: "firmino", name: "Roberto Firmino", number: 9 },
      { id: "mane", name: "Sadio Mané", number: 19 },
      { id: "lallana", name: "Adam Lallana", number: 20, sub: true },
      { id: "can", name: "Emre Can", number: 23, sub: true },
      { id: "mignolet", name: "Simon Mignolet", number: 22, sub: true },
      { id: "clyne", name: "Nathaniel Clyne", number: 2, sub: true },
      { id: "klavan", name: "Ragnar Klavan", number: 17, sub: true },
      { id: "moreno", name: "Alberto Moreno", number: 18, sub: true },
      { id: "solanke", name: "Dominic Solanke", number: 29, sub: true },
    ],
  },
  finalScore: { home: 3, away: 1 },
  events: [
    // From Karius's throw (Wikipedia, ESPN).
    { type: "goal", team: "home", minute: 51, extra: 0, scorer: "benzema", assist: null, ownGoal: false },
    // Lovren's headed knock-down from a corner (Wikipedia, ESPN, Sports Mole, TNT).
    { type: "goal", team: "away", minute: 55, extra: 0, scorer: "mane", assist: "lovren", ownGoal: false },
    // An overhead kick from Marcelo's cross (Wikipedia, Sports Mole).
    { type: "goal", team: "home", minute: 64, extra: 0, scorer: "bale", assist: "marcelo", ownGoal: false },
    // A long shot that went through Karius's hands (Wikipedia, ESPN, Sports
    // Mole, TNT); Marcelo (ESPN commentary, Transfermarkt).
    { type: "goal", team: "home", minute: 83, extra: 0, scorer: "bale", assist: "marcelo", ownGoal: false },
  ],
};
