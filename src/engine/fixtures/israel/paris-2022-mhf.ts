// 2022–23 UEFA Champions League, Group H: Paris Saint-Germain 7–2 Maccabi Haifa,
// 25 October 2022, Parc des Princes, Paris.
//
// Sources:
// - English Wikipedia "2022–23 UEFA Champions League group stage" (date,
//   venue, scorers, minutes).
// - ESPN line-ups page and match report (gameId 652654): starting XI and full
//   bench with numbers, substitutions, goals with minutes, set-ups.
// - TNT Sports live-lineup page (mtc1351209): XI and full bench with numbers
//   (10 PSG and 11 Haifa substitutes, same players and numbers as ESPN), and
//   its match report: set-ups.
// - UEFA.com "In the zone" analysis of Paris's front three: set-ups, minutes.
// - Walla Sport match report (item 3536870), in Hebrew: line-ups, set-ups.
//   Sport1 (Maariv, 977244) carries nearly the same text, so it is not
//   counted as an independent source.
// - beIN Sports, Times of Israel, Goal.com and Flashscore (both in French)
//   match reports: set-ups.
//
// Assists:
// - Messi's first: Mbappé (ESPN, TNT, beIN, Walla, Times of Israel).
// - Neymar: Messi (TNT, beIN, Walla, Times of Israel).
// - Seck's first: Atzili's free kick (ESPN, TNT, beIN, Walla, Times of Israel).
// - Seck's second: Pierrot's header (TNT, Goal.com; Walla has Batubinsika and
//   Pierrot heading the ball on; Transfermarkt, checked by the user: Pierrot).
// - Mbappé's second: Hakimi's cross (ESPN, TNT, beIN, Walla, Times of Israel).
// - Soler: Messi (ESPN, TNT, beIN, Walla).
//
// Uncertain:
// - Messi's second, assist: he exchanged passes with Mbappé (UEFA.com, Walla,
//   Times of Israel, Flashscore) or with Neymar (ESPN's report, also printed
//   by JPost and Yahoo). Mbappé used, as on Transfermarkt (checked by the user). UEFA.com gives Mbappé only one assist in
//   the match, so officially this goal may have another assist or none.
// - Mbappé's first, assist: Neymar's rabona (UEFA.com, Walla), but the ball
//   came back to Mbappé off Abu Fani before the shot (Walla; beIN "ricocheted"),
//   and Transfermarkt lists no assist (checked by the user). null used.
// - Messi's second, minute: 44 (Wikipedia, ESPN, TNT) or 45 (UEFA.com, Walla).
//   44 used.
// - UEFA.com's goal list, as fetched, names Messi for the 35th-minute goal; its
//   own text and every other source say Neymar.
// - Own goal: 67 (Wikipedia, ESPN, TNT, UEFA.com, Walla) or 68 (Sport1).
// - Meir's number: 22 (ESPN, TNT, Wikipedia) or 25 (Walla). 22 used.
// - Name spellings: as in haifa-2022-juv.ts; "Roei Fuchs" (Wikipedia "Roee
//   Fucs"), "Roi Mishpati" (TNT, Wikipedia; ESPN "Mashpati"), "Maor Levi" (TNT "M. Levy").
// - The line-up pages print surnames and initials only: most PSG first names
//   are the players' usual full names, not copied from a source.

import type { Match } from "../../types";

export const paris2022Mhf: Match = {
  id: "2022-10-25-ucl-group-psg-hai",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Group H",
  date: "2022-10-25",
  venue: "Parc des Princes, Paris",
  // Hint: the result (the user's wording); Haifa's fans filling the stands (mako,
  // Radio France's Bruno Salomon). Approved by the user.
  hint: "A humbling night for Haifa in Paris, but their fans take over the stands.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 1, score: 2, scorers: 2 },
  homeTeam: {
    id: "psg",
    name: "Paris Saint-Germain",
    colors: { primary: "#004170", secondary: "#da291c" },
    players: [
      { id: "donnarumma", name: "Gianluigi Donnarumma", number: 99 },
      { id: "hakimi", name: "Achraf Hakimi", number: 2 },
      { id: "marquinhos", name: "Marquinhos", number: 5 },
      { id: "ramos", name: "Sergio Ramos", number: 4 },
      { id: "bernat", name: "Juan Bernat", number: 14 },
      { id: "vitinha", name: "Vitinha", number: 17 },
      { id: "ruiz", name: "Fabián Ruiz", number: 8 },
      { id: "sanches", name: "Renato Sanches", number: 18 },
      { id: "messi", name: "Lionel Messi", number: 30 },
      { id: "neymar", name: "Neymar", number: 10 },
      { id: "mbappe", name: "Kylian Mbappé", number: 7 },
      { id: "navas", name: "Keylor Navas", number: 1, sub: true },
      { id: "kimpembe", name: "Presnel Kimpembe", number: 3, sub: true },
      { id: "rico", name: "Sergio Rico", number: 16, sub: true },
      { id: "sarabia", name: "Pablo Sarabia", number: 19, sub: true },
      { id: "mendes", name: "Nuno Mendes", number: 25, sub: true },
      { id: "mukiele", name: "Nordi Mukiele", number: 26, sub: true },
      { id: "soler", name: "Carlos Soler", number: 28, sub: true },
      { id: "bitshiabu", name: "El Chadaille Bitshiabu", number: 31, sub: true },
      { id: "zaire-emery", name: "Warren Zaïre-Emery", number: 33, sub: true },
      { id: "ekitike", name: "Hugo Ekitike", number: 44, sub: true },
    ],
  },
  awayTeam: {
    id: "hai",
    name: "Maccabi Haifa",
    colors: { primary: "#00703c", secondary: "#ffffff" },
    players: [
      { id: "cohen", name: "Josh Cohen", number: 44 },
      { id: "seck", name: "Abdoulaye Seck", number: 30 },
      { id: "batubinsika", name: "Dylan Batubinsika", number: 19 },
      { id: "goldberg", name: "Sean Goldberg", number: 3 },
      { id: "mohamed", name: "Ali Mohamed", number: 4 },
      { id: "abu-fani", name: "Mohammad Abu Fani", number: 16 },
      { id: "lavi", name: "Neta Lavi", number: 6 },
      { id: "chery", name: "Tjaronn Chery", number: 10 },
      { id: "cornud", name: "Pierre Cornud", number: 27 },
      { id: "atzili", name: "Omer Atzili", number: 7 },
      { id: "pierrot", name: "Frantzdy Pierrot", number: 9 },
      { id: "tchibota", name: "Mavis Tchibota", number: 11, sub: true },
      { id: "menachem", name: "Sun Menachem", number: 12, sub: true },
      { id: "rukavytsya", name: "Nikita Rukavytsya", number: 13, sub: true },
      { id: "arad", name: "Ofri Arad", number: 15, sub: true },
      { id: "david", name: "Dean David", number: 21, sub: true },
      { id: "meir", name: "Raz Meir", number: 22, sub: true },
      { id: "levi", name: "Maor Levi", number: 33, sub: true },
      { id: "eliyahu", name: "Inon Eliyahu", number: 36, sub: true },
      { id: "gershon", name: "Rami Gershon", number: 55, sub: true },
      { id: "fuchs", name: "Roei Fuchs", number: 77, sub: true },
      { id: "mishpati", name: "Roi Mishpati", number: 90, sub: true },
    ],
  },
  finalScore: { home: 7, away: 2 },
  events: [
    // Mbappé laid it off, Messi scored with the outside of his left foot.
    { type: "goal", team: "home", minute: 19, extra: 0, scorer: "messi", assist: "mbappe", ownGoal: false },
    // Neymar's rabona came back to Mbappé off Abu Fani, and he curled it into the far corner.
    { type: "goal", team: "home", minute: 32, extra: 0, scorer: "mbappe", assist: null, ownGoal: false },
    // Messi's pass on the counter-attack, Neymar's shot went in off the post.
    { type: "goal", team: "home", minute: 35, extra: 0, scorer: "neymar", assist: "messi", ownGoal: false },
    // Atzili's free kick, Seck's header.
    { type: "goal", team: "away", minute: 38, extra: 0, scorer: "seck", assist: "atzili", ownGoal: false },
    // An exchange of passes with Mbappé, a low shot into the corner (assist disputed, see above).
    { type: "goal", team: "home", minute: 44, extra: 0, scorer: "messi", assist: "mbappe", ownGoal: false },
    // After a corner: Pierrot's header, Seck headed it over Donnarumma.
    { type: "goal", team: "away", minute: 50, extra: 0, scorer: "seck", assist: "pierrot", ownGoal: false },
    // Hakimi's cross, Mbappé shot into the far corner.
    { type: "goal", team: "home", minute: 64, extra: 0, scorer: "mbappe", assist: "hakimi", ownGoal: false },
    // Goldberg turned Neymar's low cross into his own net.
    { type: "goal", team: "home", minute: 67, extra: 0, scorer: "goldberg", assist: null, ownGoal: true },
    // Messi's lay-off, Soler's low shot.
    { type: "goal", team: "home", minute: 84, extra: 0, scorer: "soler", assist: "messi", ownGoal: false },
  ],
};
