// 2022–23 UEFA Champions League, Group H: Maccabi Haifa 1–3 Paris Saint-Germain,
// 14 September 2022, Sammy Ofer Stadium, Haifa.
//
// Sources:
// - English Wikipedia "2022–23 UEFA Champions League group stage" (date,
//   venue, scorers, minutes).
// - ESPN line-ups page (gameId 652614): starting XI and full bench with
//   numbers, substitutions, goals with minutes.
// - TNT Sports live-lineup page (mtc1351215): XI and full bench with numbers
//   (same players and numbers as ESPN), goals and substitutions.
// - Walla Sport match report (item 3530369), in Hebrew: line-ups, how each
//   goal came about.
// - Sport1 (Maariv) match report (article 950982), in Hebrew: set-ups.
//   Its wording overlaps with Walla's, so the two are not counted as independent.
// - Jerusalem Post report (article 717290): set-ups of the first three goals.
// - KSL.com match report (article 50476289): set-ups of the three PSG goals.
// - English Wikipedia "2022–23 Maccabi Haifa F.C. season": Haifa full names.
//
// Assists:
// - Chery: Haziza's cross (Walla, JPost).
// - Messi: Mbappé's pass (Walla, Sport1, JPost, KSL).
// - Mbappé: Messi's through ball (Walla, Sport1, JPost, KSL).
// - Neymar: Verratti's lofted pass (Walla, Sport1, KSL).
//
// Uncertain:
// - Name spellings: "Roi Mishpati" (Wikipedia, TNT; ESPN
//   "Mashpati"); "Maor Levi" (ESPN "Levi", TNT "M. Levy"); "Dolev Haziza"
//   (TNT, Wikipedia; ESPN "Hazizia"); "Sun Menachem" (ESPN, TNT; Wikipedia
//   "Menahem"). Haifa spellings match haifa-2022-juv.ts.
// - The line-up pages print surnames and initials only: most PSG first names
//   are the players' usual full names, not copied from a source.

import type { Match } from "../../types";

export const haifa2022Psg: Match = {
  id: "2022-09-14-ucl-group-hai-psg",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Group H",
  date: "2022-09-14",
  venue: "Sammy Ofer Stadium, Haifa",
  // Hint: the line-ups. Approved by the user.
  hint: "The night Messi, Neymar and Mbappé came to Haifa.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 1, score: 2, scorers: 1 },
  homeTeam: {
    id: "hai",
    name: "Maccabi Haifa",
    colors: { primary: "#00703c", secondary: "#ffffff" },
    players: [
      { id: "cohen", name: "Josh Cohen", number: 44 },
      { id: "sundgren", name: "Daniel Sundgren", number: 2 },
      { id: "goldberg", name: "Sean Goldberg", number: 3 },
      { id: "batubinsika", name: "Dylan Batubinsika", number: 19 },
      { id: "cornud", name: "Pierre Cornud", number: 27 },
      { id: "lavi", name: "Neta Lavi", number: 6 },
      { id: "abu-fani", name: "Mohammad Abu Fani", number: 16 },
      { id: "chery", name: "Tjaronn Chery", number: 10 },
      { id: "atzili", name: "Omer Atzili", number: 7 },
      { id: "haziza", name: "Dolev Haziza", number: 8 },
      { id: "pierrot", name: "Frantzdy Pierrot", number: 9 },
      { id: "mohamed", name: "Ali Mohamed", number: 4, sub: true },
      { id: "tchibota", name: "Mavis Tchibota", number: 11, sub: true },
      { id: "menachem", name: "Sun Menachem", number: 12, sub: true },
      { id: "rukavytsya", name: "Nikita Rukavytsya", number: 13, sub: true },
      { id: "arad", name: "Ofri Arad", number: 15, sub: true },
      { id: "david", name: "Dean David", number: 21, sub: true },
      { id: "meir", name: "Raz Meir", number: 22, sub: true },
      { id: "seck", name: "Abdoulaye Seck", number: 30, sub: true },
      { id: "levi", name: "Maor Levi", number: 33, sub: true },
      { id: "eliyahu", name: "Inon Eliyahu", number: 36, sub: true },
      { id: "gershon", name: "Rami Gershon", number: 55, sub: true },
      { id: "mishpati", name: "Roi Mishpati", number: 90, sub: true },
    ],
  },
  awayTeam: {
    id: "psg",
    name: "Paris Saint-Germain",
    colors: { primary: "#004170", secondary: "#da291c" },
    players: [
      { id: "donnarumma", name: "Gianluigi Donnarumma", number: 99 },
      { id: "mukiele", name: "Nordi Mukiele", number: 26 },
      { id: "marquinhos", name: "Marquinhos", number: 5 },
      { id: "ramos", name: "Sergio Ramos", number: 4 },
      { id: "pereira", name: "Danilo Pereira", number: 15 },
      { id: "mendes", name: "Nuno Mendes", number: 25 },
      { id: "verratti", name: "Marco Verratti", number: 6 },
      { id: "vitinha", name: "Vitinha", number: 17 },
      { id: "messi", name: "Lionel Messi", number: 30 },
      { id: "neymar", name: "Neymar", number: 10 },
      { id: "mbappe", name: "Kylian Mbappé", number: 7 },
      { id: "hakimi", name: "Achraf Hakimi", number: 2, sub: true },
      { id: "ruiz", name: "Fabián Ruiz", number: 8, sub: true },
      { id: "bernat", name: "Juan Bernat", number: 14, sub: true },
      { id: "rico", name: "Sergio Rico", number: 16, sub: true },
      { id: "sarabia", name: "Pablo Sarabia", number: 19, sub: true },
      { id: "soler", name: "Carlos Soler", number: 28, sub: true },
      { id: "bitshiabu", name: "El Chadaille Bitshiabu", number: 31, sub: true },
      { id: "zaire-emery", name: "Warren Zaïre-Emery", number: 33, sub: true },
      { id: "ekitike", name: "Hugo Ekitike", number: 44, sub: true },
      { id: "letellier", name: "Alexandre Letellier", number: 90, sub: true },
    ],
  },
  finalScore: { home: 1, away: 3 },
  events: [
    // Haziza's cross, Chery volleyed in (Walla, JPost).
    { type: "goal", team: "home", minute: 24, extra: 0, scorer: "chery", assist: "haziza", ownGoal: false },
    // Mbappé's pass into the middle, Messi scored from close range.
    { type: "goal", team: "away", minute: 37, extra: 0, scorer: "messi", assist: "mbappe", ownGoal: false },
    // Messi's through ball to Mbappé.
    { type: "goal", team: "away", minute: 69, extra: 0, scorer: "mbappe", assist: "messi", ownGoal: false },
    // Verratti's lofted ball, Neymar scored from close range (Walla, Sport1).
    { type: "goal", team: "away", minute: 88, extra: 0, scorer: "neymar", assist: "verratti", ownGoal: false },
  ],
};
