// 2019–20 UEFA Champions League, quarter-final (a single match in Lisbon):
// Barcelona 2–8 Bayern Munich.
//
// Checked against Wikipedia "FC Barcelona 2–8 FC Bayern Munich" (the Details
// box and the match summary) and ESPN (gameId 573704, line-ups, scorers,
// commentary and report): both agree on both starting XIs, both benches
// (used and unused), shirt numbers and the goal minutes. Set-ups also
// checked against Bundesliga.com ("Remembering Bayern Munich's 8-2 drubbing
// of Barcelona"):
// - Lewandowski for Müller's first (a one-two): Wikipedia, Bundesliga.
// - Alaba's own goal, from a cross: Wikipedia, Bundesliga.
// - Gnabry for Perišić: Wikipedia, ESPN, Bundesliga.
// - Kimmich for Müller's second: Wikipedia, ESPN, Bundesliga.
// - Suárez: a turn and finish (Wikipedia), "a brilliant individual effort"
//   (Bundesliga). No assist.
// - Davies for Kimmich: Wikipedia, ESPN, Bundesliga.
// - Coutinho for Lewandowski: Wikipedia, ESPN ("Assisted by Philippe
//   Coutinho"), Bundesliga.
// - Müller and Lucas Hernández for Coutinho's two: Wikipedia, ESPN
//   commentary ("Assisted by").
// Uncertain:
// - Perišić's minute: 21 (ESPN, Wikipedia's summary, Bundesliga "a minute
//   after Messi's chance") or 22 (Wikipedia's match box). 21, by the majority.
// - Gnabry's goal: Goretzka's pass (Wikipedia, Bundesliga) or Müller's
//   (ESPN's report). Goretzka, by the majority.

import type { Match } from "../types";

export const lisbon2020: Match = {
  id: "2020-08-14-ucl-qf-bar-bay",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Quarter-final",
  date: "2020-08-14",
  venue: "Estádio da Luz, Lisbon",
  // FC Barcelona's own site: the club's heaviest ever defeat in European
  // football. Approved by the user.
  hint: "Barcelona's heaviest defeat ever in Europe.",
  // difficulty-rater, approved by the user 2026-12-05 (easy).
  difficultyRating: { fame: 1, score: 1, scorers: 2 },
  homeTeam: {
    id: "bar",
    name: "Barcelona",
    colors: { primary: "#a50044", secondary: "#004d98" },
    players: [
      { id: "ter-stegen", name: "Marc-André ter Stegen", number: 1 },
      { id: "semedo", name: "Nélson Semedo", number: 2 },
      { id: "pique", name: "Gerard Piqué", number: 3 },
      { id: "lenglet", name: "Clément Lenglet", number: 15 },
      { id: "alba", name: "Jordi Alba", number: 18 },
      { id: "sergi-roberto", name: "Sergi Roberto", number: 20 },
      { id: "busquets", name: "Sergio Busquets", number: 5 },
      { id: "f-de-jong", name: "Frenkie de Jong", number: 21 },
      { id: "vidal", name: "Arturo Vidal", number: 22 },
      { id: "messi", name: "Lionel Messi", number: 10 },
      { id: "suarez", name: "Luis Suárez", number: 9 },
      { id: "griezmann", name: "Antoine Griezmann", number: 17, sub: true },
      { id: "ansu-fati", name: "Ansu Fati", number: 31, sub: true },
      { id: "neto", name: "Neto", number: 13, sub: true },
      { id: "inaki-pena", name: "Iñaki Peña", number: 26, sub: true },
      { id: "firpo", name: "Junior Firpo", number: 24, sub: true },
      { id: "araujo", name: "Ronald Araújo", number: 33, sub: true },
      { id: "mingueza", name: "Óscar Mingueza", number: 44, sub: true },
      { id: "rakitic", name: "Ivan Rakitić", number: 4, sub: true },
      { id: "puig", name: "Riqui Puig", number: 28, sub: true },
      { id: "monchu", name: "Monchu", number: 42, sub: true },
      { id: "reis", name: "Ludovit Reis", number: 46, sub: true },
      { id: "dembele", name: "Ousmane Dembélé", number: 11, sub: true },
    ],
  },
  awayTeam: {
    id: "bay",
    name: "Bayern Munich",
    colors: { primary: "#dc052d", secondary: "#ffffff" },
    players: [
      { id: "neuer", name: "Manuel Neuer", number: 1 },
      { id: "kimmich", name: "Joshua Kimmich", number: 32 },
      { id: "boateng", name: "Jérôme Boateng", number: 17 },
      { id: "alaba", name: "David Alaba", number: 27 },
      { id: "davies", name: "Alphonso Davies", number: 19 },
      { id: "goretzka", name: "Leon Goretzka", number: 18 },
      { id: "thiago", name: "Thiago", number: 6 },
      { id: "gnabry", name: "Serge Gnabry", number: 22 },
      { id: "muller", name: "Thomas Müller", number: 25 },
      { id: "perisic", name: "Ivan Perišić", number: 14 },
      { id: "lewandowski", name: "Robert Lewandowski", number: 9 },
      { id: "coman", name: "Kingsley Coman", number: 29, sub: true },
      { id: "coutinho", name: "Philippe Coutinho", number: 10, sub: true },
      { id: "sule", name: "Niklas Süle", number: 4, sub: true },
      { id: "l-hernandez", name: "Lucas Hernandez", number: 21, sub: true },
      { id: "tolisso", name: "Corentin Tolisso", number: 24, sub: true },
      { id: "ulreich", name: "Sven Ulreich", number: 26, sub: true },
      { id: "hoffmann", name: "Ron-Thorben Hoffmann", number: 39, sub: true },
      { id: "odriozola", name: "Álvaro Odriozola", number: 2, sub: true },
      { id: "j-martinez", name: "Javi Martínez", number: 8, sub: true },
      { id: "cuisance", name: "Michaël Cuisance", number: 11, sub: true },
      { id: "musiala", name: "Jamal Musiala", number: 42, sub: true },
      { id: "zirkzee", name: "Joshua Zirkzee", number: 35, sub: true },
    ],
  },
  finalScore: { home: 2, away: 8 },
  events: [
    // A one-two with Lewandowski (Wikipedia, Bundesliga).
    { type: "goal", team: "away", minute: 4, extra: 0, scorer: "muller", assist: "lewandowski", ownGoal: false },
    // Alaba turned a cross into his own net (Wikipedia, Bundesliga).
    { type: "goal", team: "home", minute: 7, extra: 0, scorer: "alaba", assist: null, ownGoal: true },
    // Gnabry's pass (Wikipedia, ESPN, Bundesliga).
    { type: "goal", team: "away", minute: 21, extra: 0, scorer: "perisic", assist: "gnabry", ownGoal: false },
    // Goretzka's chipped pass (Wikipedia, Bundesliga; ESPN says Müller).
    { type: "goal", team: "away", minute: 27, extra: 0, scorer: "gnabry", assist: "goretzka", ownGoal: false },
    // Kimmich's cross (Wikipedia, ESPN, Bundesliga).
    { type: "goal", team: "away", minute: 31, extra: 0, scorer: "muller", assist: "kimmich", ownGoal: false },
    // A turn and finish (Wikipedia, Bundesliga).
    { type: "goal", team: "home", minute: 57, extra: 0, scorer: "suarez", assist: null, ownGoal: false },
    // Davies's cut-back (Wikipedia, ESPN, Bundesliga).
    { type: "goal", team: "away", minute: 63, extra: 0, scorer: "kimmich", assist: "davies", ownGoal: false },
    // A header from Coutinho's cross (Wikipedia, ESPN, Bundesliga).
    { type: "goal", team: "away", minute: 82, extra: 0, scorer: "lewandowski", assist: "coutinho", ownGoal: false },
    // Müller's pass (Wikipedia, ESPN).
    { type: "goal", team: "away", minute: 85, extra: 0, scorer: "coutinho", assist: "muller", ownGoal: false },
    // Lucas Hernández's headed pass (Wikipedia, ESPN).
    { type: "goal", team: "away", minute: 89, extra: 0, scorer: "coutinho", assist: "l-hernandez", ownGoal: false },
  ],
};
