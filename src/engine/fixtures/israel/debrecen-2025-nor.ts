// 2026 FIFA World Cup qualification, UEFA Group I: Israel 2–4 Norway,
// 25 March 2025, Nagyerdei Stadion, Debrecen (Israel's home match, played in
// Hungary).
//
// Sources:
// - English Wikipedia "2026 FIFA World Cup qualification – UEFA Group I"
//   (date, venue, score, scorers, minutes).
// - ESPN line-ups and commentary pages (gameId 724942): starting XI and full
//   bench with numbers, goals with minutes, assists of the last two goals.
// - TNT Sports live-lineup page (mtc1574748): XI and full bench with numbers
//   (12 substitutes each, same players and numbers as ESPN).
// - RSSSF "Norway International Matches - Details 2025": scorers, minutes,
//   venue, XI and full bench with full names (no numbers).
// - Sporting Life commentary and livescore.mobi: all goals with assists.
// - Sport1 (Maariv) live report, in Hebrew: XI with numbers, how each goal
//   came about. Ynet match report, in Hebrew: XI, substitutions, goals.
// - Soccerway match report, in Polish: how the goals came about.
//
// Assists (Sporting Life and livescore.mobi agree on all six):
// - Møller Wolfe, Sørloth, Haaland: Ødegaard (also Sport1, "שלושה בישולים").
// - Abu Fani: Abada (also Sport1, "אבו פאני קיבל פס קטן מעבדה", and Ynet).
// - Ajer: Berge (also Soccerway). Sport1 and Ynet name no passer.
// - Turgeman: Gloukh (also ESPN and Sport1).
//
// Uncertain:
// - Ajer's goal: 65 (Wikipedia, ESPN, RSSSF, Sport1, Walla); Ynet writes 63.
// - theScore lists all six goals as unassisted, against every source above.
// - Name spellings follow oslo-2025-isr.ts and budapest-2024-bel.ts. Sporting
//   Life writes "Mohamed Abu Fani"; ESPN writes "Matias Dyngeland".

import type { Match } from "../../types";

export const debrecen2025Nor: Match = {
  id: "2025-03-25-wcq-group-isr-nor",
  pool: "daily",
  competitionId: "wcq",
  competition: "FIFA World Cup qualification — UEFA Group I",
  date: "2025-03-25",
  venue: "Nagyerdei Stadion, Debrecen",
  // Hint: Norwegian fans disrupted Hatikva (Ynet, ynetnews, Dagbladet); Turgeman's
  // first senior goal (Sport1, Walla). Approved by the user.
  hint: "Norwegian fans drown out Hatikva, and Dor Turgeman scores his first goal for Israel.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "isr",
    name: "Israel",
    colors: { primary: "#0038b8", secondary: "#ffffff" },
    players: [
      { id: "d-peretz", name: "Daniel Peretz", number: 1 },
      { id: "shlomo", name: "Raz Shlomo", number: 4 },
      { id: "nachmias", name: "Idan Nachmias", number: 5 },
      { id: "goldberg", name: "Sean Goldberg", number: 3 },
      { id: "abada", name: "Liel Abada", number: 19 },
      { id: "dor-peretz", name: "Dor Peretz", number: 8 },
      { id: "e-peretz", name: "Eliel Peretz", number: 15 },
      { id: "jaber", name: "Mahmoud Jaber", number: 22 },
      { id: "solomon", name: "Manor Solomon", number: 10 },
      { id: "gloukh", name: "Oscar Gloukh", number: 11 },
      { id: "turgeman", name: "Dor Turgeman", number: 17 },
      { id: "dasa", name: "Eli Dasa", number: 2, sub: true },
      { id: "lavi", name: "Neta Lavi", number: 6, sub: true },
      { id: "shua", name: "Yarden Shua", number: 7, sub: true },
      { id: "baribo", name: "Tai Baribo", number: 9, sub: true },
      { id: "revivo", name: "Roy Revivo", number: 12, sub: true },
      { id: "khalaili", name: "Anan Khalaili", number: 13, sub: true },
      { id: "mizrahi", name: "Guy Mizrahi", number: 14, sub: true },
      { id: "abu-fani", name: "Mohammad Abu Fani", number: 16, sub: true },
      { id: "glazer", name: "Omri Glazer", number: 18, sub: true },
      { id: "biton", name: "Dan Biton", number: 20, sub: true },
      { id: "david", name: "Dean David", number: 21, sub: true },
      { id: "gerafi", name: "Yoav Gerafi", number: 23, sub: true },
    ],
  },
  awayTeam: {
    id: "nor",
    name: "Norway",
    colors: { primary: "#ba0c2f", secondary: "#00205b" },
    players: [
      { id: "nyland", name: "Ørjan Nyland", number: 1 },
      { id: "ryerson", name: "Julian Ryerson", number: 14 },
      { id: "ajer", name: "Kristoffer Ajer", number: 3 },
      { id: "heggem", name: "Torbjørn Heggem", number: 17 },
      { id: "moller-wolfe", name: "David Møller Wolfe", number: 5 },
      { id: "odegaard", name: "Martin Ødegaard", number: 10 },
      { id: "berge", name: "Sander Berge", number: 8 },
      { id: "berg", name: "Patrick Berg", number: 6 },
      { id: "schjelderup", name: "Andreas Schjelderup", number: 20 },
      { id: "sorloth", name: "Alexander Sørloth", number: 7 },
      { id: "haaland", name: "Erling Haaland", number: 9 },
      { id: "gregersen", name: "Stian Gregersen", number: 2, sub: true },
      { id: "langas", name: "Sondre Langås", number: 4, sub: true },
      { id: "botheim", name: "Erik Botheim", number: 11, sub: true },
      { id: "dyngeland", name: "Mathias Dyngeland", number: 12, sub: true },
      { id: "selvik", name: "Egil Selvik", number: 13, sub: true },
      { id: "hauge", name: "Jens Petter Hauge", number: 15, sub: true },
      { id: "holmgren-pedersen", name: "Marcus Holmgren Pedersen", number: 16, sub: true },
      { id: "aasgaard", name: "Thelo Aasgaard", number: 18, sub: true },
      { id: "donnum", name: "Aron Dønnum", number: 19, sub: true },
      { id: "hanche-olsen", name: "Andreas Hanche-Olsen", number: 21, sub: true },
      { id: "horn-myhre", name: "Felix Horn Myhre", number: 22, sub: true },
      { id: "berg-johnsen", name: "Lasse Berg Johnsen", number: 23, sub: true },
    ],
  },
  finalScore: { home: 2, away: 4 },
  events: [
    // Ødegaard's through ball.
    { type: "goal", team: "away", minute: 39, extra: 0, scorer: "moller-wolfe", assist: "odegaard", ownGoal: false },
    // Abada's short pass, a deflected shot from about 20 metres.
    { type: "goal", team: "home", minute: 55, extra: 0, scorer: "abu-fani", assist: "abada", ownGoal: false },
    // Ødegaard's corner, Sørloth's header from close range.
    { type: "goal", team: "away", minute: 59, extra: 0, scorer: "sorloth", assist: "odegaard", ownGoal: false },
    // Berge's cross after a corner was cleared.
    { type: "goal", team: "away", minute: 65, extra: 0, scorer: "ajer", assist: "berge", ownGoal: false },
    // Another Ødegaard through ball.
    { type: "goal", team: "away", minute: 83, extra: 0, scorer: "haaland", assist: "odegaard", ownGoal: false },
    // Gloukh's through ball, Turgeman's first goal for the senior national team.
    { type: "goal", team: "home", minute: 90, extra: 3, scorer: "turgeman", assist: "gloukh", ownGoal: false },
  ],
};
