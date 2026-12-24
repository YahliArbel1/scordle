// 2026 FIFA World Cup, Group I: Norway 1–4 France. Wikipedia: Dembélé
// became "the second-fastest hat-trick scorer in World Cup history after
// Erich Probst"; ESPN: "a stunning first-half hat-trick".
//
// Checked against Wikipedia "2026 FIFA World Cup Group I" (line-up box
// quoted) and ESPN (gameId 760475): both agree on both starting XIs, shirt
// numbers, the used substitutes and the goals. Norway is listed first.
// - 7', 20', 32' Dembélé, 21' Aasgaard: no assist named in any source.
// - 90+4' Doué: header; ESPN credits Barcola's assist, and Sky Sports'
//   report (read only through a summary) names Barcola's cross.
// Uncertain:
// - Unused substitutes: ESPN only, with initials; full names are the
//   players' usual names.
// - Strand Larsen's penalty at 50' was saved by Maignan (ESPN commentary;
//   the user confirmed); ESPN's shot map says "off target".
// - Norway's colours are new to the game (red/white).

import type { Match } from "../types";

export const foxborough2026: Match = {
  id: "2026-06-26-wc-group-nor-fra",
  competitionId: "wc",
  competition: "FIFA World Cup — Group stage",
  date: "2026-06-26",
  venue: "Gillette Stadium, Foxborough",
  // Both on Norway's unused bench (ESPN); reports say Norway rested ten
  // first-choice players. Approved by the user.
  hint: "Norway rest Haaland and Ødegaard against France.",
  // difficulty-rater, approved by the user 2026-12-24 (medium).
  difficultyRating: { fame: 2, score: 3, scorers: 1 },
  homeTeam: {
    id: "nor",
    name: "Norway",
    colors: { primary: "#ba0c2f", secondary: "#ffffff" },
    players: [
      { id: "selvik", name: "Egil Selvik", number: 13 },
      { id: "aursnes", name: "Fredrik Aursnes", number: 14 },
      { id: "falchener", name: "Henrik Falchener", number: 25 },
      { id: "ostigard", name: "Leo Østigård", number: 4 },
      { id: "bjorkan", name: "Fredrik André Bjørkan", number: 15 },
      { id: "berg", name: "Patrick Berg", number: 6 },
      { id: "thorstvedt", name: "Kristian Thorstvedt", number: 18 },
      { id: "aasgaard", name: "Thelo Aasgaard", number: 19 },
      { id: "bobb", name: "Oscar Bobb", number: 22 },
      { id: "strand-larsen", name: "Jørgen Strand Larsen", number: 11 },
      { id: "schjelderup", name: "Andreas Schjelderup", number: 21 },
      { id: "thorsby", name: "Morten Thorsby", number: 2, sub: true },
      { id: "holmgren-pedersen", name: "Marcus Holmgren Pedersen", number: 16, sub: true },
      { id: "langas", name: "Sondre Langås", number: 24, sub: true },
      { id: "hauge", name: "Jens Petter Hauge", number: 23, sub: true },
      { id: "nusa", name: "Antonio Nusa", number: 20, sub: true },
      { id: "sorloth", name: "Alexander Sørloth", number: 7, sub: true },
      { id: "moller-wolfe", name: "David Møller Wolfe", number: 5, sub: true },
      { id: "ajer", name: "Kristoffer Ajer", number: 3, sub: true },
      { id: "heggem", name: "Torbjørn Heggem", number: 17, sub: true },
      { id: "odegaard", name: "Martin Ødegaard", number: 10, sub: true },
      { id: "tangvik", name: "Sander Tangvik", number: 12, sub: true },
      { id: "berge", name: "Sander Berge", number: 8, sub: true },
      { id: "ryerson", name: "Julian Ryerson", number: 26, sub: true },
      { id: "haaland", name: "Erling Haaland", number: 9, sub: true },
      { id: "nyland", name: "Ørjan Nyland", number: 1, sub: true },
    ],
  },
  awayTeam: {
    id: "fra",
    name: "France",
    colors: { primary: "#002654", secondary: "#ffffff" },
    players: [
      { id: "maignan", name: "Mike Maignan", number: 16 },
      { id: "kounde", name: "Jules Koundé", number: 5 },
      { id: "upamecano", name: "Dayot Upamecano", number: 4 },
      { id: "lacroix", name: "Maxence Lacroix", number: 26 },
      { id: "t-hernandez", name: "Théo Hernandez", number: 19 },
      { id: "tchouameni", name: "Aurélien Tchouaméni", number: 8 },
      { id: "kone", name: "Manu Koné", number: 6 },
      { id: "dembele", name: "Ousmane Dembélé", number: 7 },
      { id: "olise", name: "Michael Olise", number: 11 },
      { id: "doue", name: "Désiré Doué", number: 20 },
      { id: "mbappe", name: "Kylian Mbappé", number: 10 },
      { id: "barcola", name: "Bradley Barcola", number: 12, sub: true },
      { id: "cherki", name: "Rayan Cherki", number: 24, sub: true },
      { id: "konate", name: "Ibrahima Konaté", number: 15, sub: true },
      { id: "mateta", name: "Jean-Philippe Mateta", number: 22, sub: true },
      { id: "gusto", name: "Malo Gusto", number: 2, sub: true },
      { id: "samba", name: "Brice Samba", number: 1, sub: true },
      { id: "digne", name: "Lucas Digne", number: 3, sub: true },
      { id: "saliba", name: "William Saliba", number: 17, sub: true },
      { id: "l-hernandez", name: "Lucas Hernández", number: 21, sub: true },
      { id: "thuram", name: "Marcus Thuram", number: 9, sub: true },
      { id: "akliouche", name: "Maghnes Akliouche", number: 25, sub: true },
      { id: "kante", name: "N'Golo Kanté", number: 13, sub: true },
      { id: "zaire-emery", name: "Warren Zaïre-Emery", number: 18, sub: true },
      { id: "risser", name: "Robin Risser", number: 23, sub: true },
      { id: "rabiot", name: "Adrien Rabiot", number: 14, sub: true },
    ],
  },
  finalScore: { home: 1, away: 4 },
  events: [
    { type: "goal", team: "away", minute: 7, extra: 0, scorer: "dembele", assist: null, ownGoal: false },
    { type: "goal", team: "away", minute: 20, extra: 0, scorer: "dembele", assist: null, ownGoal: false },
    { type: "goal", team: "home", minute: 21, extra: 0, scorer: "aasgaard", assist: null, ownGoal: false },
    { type: "goal", team: "away", minute: 32, extra: 0, scorer: "dembele", assist: null, ownGoal: false },
    // Header; Barcola's assist (ESPN).
    { type: "goal", team: "away", minute: 90, extra: 4, scorer: "doue", assist: "barcola", ownGoal: false },
  ],
};
