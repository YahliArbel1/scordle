// 2022 FIFA World Cup qualification, UEFA Group F: Israel 5–2 Austria,
// 4 September 2021, Sammy Ofer Stadium, Haifa.
//
// Sources:
// - English Wikipedia "2022 FIFA World Cup qualification – UEFA Group F"
//   (scorers, minutes, venue).
// - ESPN match/line-ups page (gameId 590332): starting XI and full bench with
//   numbers, substitutions, goals with minutes, full names.
// - TNT Sports live-lineup page (mtc1240292): XI and full bench with numbers
//   (12 substitutes each, same players as ESPN). Its minutes run one higher.
// - Walla Sport live blog and Sport1 (Maariv) match report, in Hebrew:
//   starting XI and how each goal came about.
// - ran.de live ticker and Salzburg24, in German: how each goal came about.
// - Jerusalem Post match report: set-ups of the Dabbur and Weissman goals.
// - national-football-teams.com, used only to check assists.
//
// Assists:
// - Dabbur: Menachem's cross (Walla, ran.de, JPost, national-football-teams).
// - Baumgartner: Grillitsch's through ball (Walla, ran.de, national-football-teams).
// - Arnautović: Schaub's ball into the middle (ran.de, national-football-teams).
// - Weissman: Glazer's steal (JPost, Sport1, national-football-teams).
// - Zahavi's second: Haziza's pass (Walla, ran.de, national-football-teams).
// - Zahavi's first: after Dragović lost the ball; no passer named (Walla,
//   ran.de, JPost), so null.
//
// Uncertain:
// - Solomon's assist: Nir Bitton in national-football-teams and Transfermarkt
//   (checked by the user); Walla, ran.de and JPost name no passer.
// - Weissman's minute: 58 (ESPN, Salzburg24, Tagesspiegel, Transfermarkt
//   checked by the user) or 59 (Wikipedia, Sport1, Walla, ran.de,
//   national-football-teams). 58 used, per the user.
// - Baumgartner's minute: 42 (Wikipedia, ESPN, ran.de, Transfermarkt checked
//   by the user) or 41 (Walla, Sport1). 42 used.
// - Weissman's assist: Walla's live blog and Salzburg24 describe it as
//   Schöpf losing the ball, without naming Glazer.
// - Name spellings: ESPN writes "Davidadze" and "Hazizia"; TNT and
//   national-football-teams write Davidzada and Haziza (used). "Hatem Abd
//   Elhamed" follows TNT ("H. Abd Elhamed"); ESPN writes "Hatem Elhamed".

import type { Match } from "../../types";

export const haifa2021: Match = {
  id: "2021-09-04-wcq-group-isr-aut",
  pool: "daily",
  competitionId: "wcq",
  competition: "FIFA World Cup qualification — UEFA Group F",
  date: "2021-09-04",
  venue: "Sammy Ofer Stadium, Haifa",
  // Sport1 quoting Krone: "זהבי הוא אימת ההגנה של נבחרת אוסטריה"; Zahavi also
  // starred against Austria in 2019 (Sport1). Approved by the user.
  hint: "Zahavi, Austria's nightmare once again.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 2, score: 1, scorers: 1 },
  homeTeam: {
    id: "isr",
    name: "Israel",
    colors: { primary: "#0038b8", secondary: "#ffffff" },
    players: [
      { id: "marciano", name: "Ofir Marciano", number: 18 },
      { id: "dasa", name: "Eli Dasa", number: 2 },
      { id: "bitton", name: "Nir Bitton", number: 4 },
      { id: "dgani", name: "Orel Dgani", number: 5 },
      { id: "tibi", name: "Eitan Tibi", number: 21 },
      { id: "abd-elhamed", name: "Hatem Abd Elhamed", number: 17 },
      { id: "menachem", name: "Sun Menachem", number: 12 },
      { id: "natcho", name: "Bibras Natcho", number: 6 },
      { id: "solomon", name: "Manor Solomon", number: 11 },
      { id: "zahavi", name: "Eran Zahavi", number: 7 },
      { id: "dabbur", name: "Munas Dabbur", number: 10 },
      { id: "harush", name: "Ariel Harush", number: 1, sub: true },
      { id: "glazer", name: "Dan Glazer", number: 3, sub: true },
      { id: "haziza", name: "Dolev Haziza", number: 8, sub: true },
      { id: "atzili", name: "Omer Atzili", number: 9, sub: true },
      { id: "arad", name: "Ofri Arad", number: 13, sub: true },
      { id: "weissman", name: "Shon Weissman", number: 14, sub: true },
      { id: "kinda", name: "Gadi Kinda", number: 15, sub: true },
      { id: "abu-fani", name: "Mohammad Abu Fani", number: 16, sub: true },
      { id: "abada", name: "Liel Abada", number: 19, sub: true },
      { id: "abu-abaid", name: "Eyad Abu Abaid", number: 20, sub: true },
      { id: "davidzada", name: "Ofir Davidzada", number: 22, sub: true },
      { id: "nitzan", name: "Itamar Nitzan", number: 23, sub: true },
    ],
  },
  awayTeam: {
    id: "aut",
    name: "Austria",
    colors: { primary: "#ed2939", secondary: "#ffffff" },
    players: [
      { id: "bachmann", name: "Daniel Bachmann", number: 13 },
      { id: "posch", name: "Stefan Posch", number: 5 },
      { id: "dragovic", name: "Aleksandar Dragović", number: 3 },
      { id: "hinteregger", name: "Martin Hinteregger", number: 4 },
      { id: "mwene", name: "Phillipp Mwene", number: 22 },
      { id: "alaba", name: "David Alaba", number: 8 },
      { id: "laimer", name: "Konrad Laimer", number: 20 },
      { id: "grillitsch", name: "Florian Grillitsch", number: 10 },
      { id: "schopf", name: "Alessandro Schöpf", number: 18 },
      { id: "baumgartner", name: "Christoph Baumgartner", number: 19 },
      { id: "arnautovic", name: "Marko Arnautović", number: 7 },
      { id: "schlager", name: "Alexander Schlager", number: 1, sub: true },
      { id: "ulmer", name: "Andreas Ulmer", number: 2, sub: true },
      { id: "ilsanker", name: "Stefan Ilsanker", number: 6, sub: true },
      { id: "demir", name: "Yusuf Demir", number: 9, sub: true },
      { id: "gregoritsch", name: "Michael Gregoritsch", number: 11, sub: true },
      { id: "lindner", name: "Heinz Lindner", number: 12, sub: true },
      { id: "jantscher", name: "Jakob Jantscher", number: 14, sub: true },
      { id: "lienhart", name: "Philipp Lienhart", number: 15, sub: true },
      { id: "trimmel", name: "Christopher Trimmel", number: 16, sub: true },
      { id: "schaub", name: "Louis Schaub", number: 17, sub: true },
      { id: "kara", name: "Ercan Kara", number: 21, sub: true },
      { id: "kainz", name: "Florian Kainz", number: 23, sub: true },
    ],
  },
  finalScore: { home: 5, away: 2 },
  events: [
    // Bitton's pass (national-football-teams, Transfermarkt checked by the user).
    { type: "goal", team: "home", minute: 5, extra: 0, scorer: "solomon", assist: "bitton", ownGoal: false },
    // Menachem's cross from the left, Dabbur finished from close range.
    { type: "goal", team: "home", minute: 20, extra: 0, scorer: "dabbur", assist: "menachem", ownGoal: false },
    // Dragović lost the ball to Zahavi near the halfway line.
    { type: "goal", team: "home", minute: 33, extra: 0, scorer: "zahavi", assist: null, ownGoal: false },
    // Grillitsch's through ball, Baumgartner lifted it over Marciano.
    { type: "goal", team: "away", minute: 42, extra: 0, scorer: "baumgartner", assist: "grillitsch", ownGoal: false },
    // Schaub's ball into the middle, Arnautović controlled and shot.
    { type: "goal", team: "away", minute: 55, extra: 0, scorer: "arnautovic", assist: "schaub", ownGoal: false },
    // Glazer's steal, Weissman's shot into the top corner.
    { type: "goal", team: "home", minute: 58, extra: 0, scorer: "weissman", assist: "glazer", ownGoal: false },
    // Haziza's pass, Zahavi scored.
    { type: "goal", team: "home", minute: 90, extra: 0, scorer: "zahavi", assist: "haziza", ownGoal: false },
  ],
};
