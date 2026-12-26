// UEFA Euro 2020 qualifying, Group G: Israel 4–2 Austria. Walla: "ערן זהבי
// כיכב עם שלושער" (Zahavi starred with a hat-trick), "משחק השיא שלו
// בנבחרת" (his best game for the national team).
//
// Checked against ESPN (gameId 529064, line-ups with shirt numbers), Walla
// (line-ups, goals and how they came about, in Hebrew) and Wikipedia ("UEFA
// Euro 2020 qualifying Group G", scorers): they agree on both starting XIs,
// the substitutes used and the goals.
// - 75' Arnautović: rebound after Harush pushed Sabitzer's shot onto the
//   post (Walla); Sabitzer's assist (the user).
// Uncertain:
// - Assists: Walla only (8' Žulj, 34' Dasa, 45' Natcho's free kick, 55'
//   Dasa, 66' Zahavi).
// - Unused substitutes: ESPN only (Walla lists only the players who came on).

import type { Match } from "../../types";

export const haifa2019Aut: Match = {
  id: "2019-03-24-euroq-group-isr-aut",
  competitionId: "euroq",
  competition: "UEFA Euro 2020 qualifying — Group G",
  date: "2019-03-24",
  venue: "Sammy Ofer Stadium, Haifa",
  // Walla: "משחק השיא שלו בנבחרת". Approved by the user.
  hint: "Eran Zahavi's best game for the national team.",
  // difficulty-rater, approved by the user 2026-12-26 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 1 },
  homeTeam: {
    id: "isr",
    name: "Israel",
    colors: { primary: "#0038b8", secondary: "#ffffff" },
    players: [
      { id: "harush", name: "Ariel Harush", number: 1 },
      { id: "dasa", name: "Eli Dasa", number: 2 },
      { id: "ben-harush", name: "Omri Ben Harush", number: 20 },
      { id: "dgani", name: "Orel Dgani", number: 4 },
      { id: "peretz", name: "Dor Peretz", number: 14 },
      { id: "kiyal", name: "Biram Kiyal", number: 21 },
      { id: "natcho", name: "Bibras Natcho", number: 6 },
      { id: "yeini", name: "Sheran Yeini", number: 12 },
      { id: "taha", name: "Loai Taha", number: 17 },
      { id: "zahavi", name: "Eran Zahavi", number: 7 },
      { id: "dabbur", name: "Munas Dabbur", number: 9 },
      { id: "a-cohen", name: "Almog Cohen", number: 8, sub: true },
      { id: "habashi", name: "Ayad Habashi", number: 5, sub: true },
      { id: "hemed", name: "Tomer Hemed", number: 10, sub: true },
      { id: "marciano", name: "Ofir Marciano", number: 18, sub: true },
      { id: "solomon", name: "Manor Solomon", number: 16, sub: true },
      { id: "micha", name: "Dor Micha", number: 15, sub: true },
      { id: "y-cohen", name: "Yonatan Cohen", number: 11, sub: true },
      { id: "gershon", name: "Rami Gershon", number: 22, sub: true },
      { id: "saba", name: "Dia Saba", number: 19, sub: true },
      { id: "gerafi", name: "Yoav Gerafi", number: 23, sub: true },
    ],
  },
  awayTeam: {
    id: "aut",
    name: "Austria",
    colors: { primary: "#ed2939", secondary: "#ffffff" },
    players: [
      { id: "lindner", name: "Heinz Lindner", number: 1 },
      { id: "ulmer", name: "Andreas Ulmer", number: 2 },
      { id: "dragovic", name: "Aleksandar Dragović", number: 3 },
      { id: "hinteregger", name: "Martin Hinteregger", number: 4 },
      { id: "wober", name: "Maximilian Wöber", number: 11 },
      { id: "lazaro", name: "Valentino Lazaro", number: 22 },
      { id: "baumgartlinger", name: "Julian Baumgartlinger", number: 14 },
      { id: "schlager", name: "Xaver Schlager", number: 23 },
      { id: "zulj", name: "Peter Žulj", number: 16 },
      { id: "sabitzer", name: "Marcel Sabitzer", number: 9 },
      { id: "arnautovic", name: "Marko Arnautović", number: 7 },
      { id: "janko", name: "Marc Janko", number: 21, sub: true },
      { id: "onisiwo", name: "Karim Onisiwo", number: 19, sub: true },
      { id: "kainz", name: "Florian Kainz", number: 17, sub: true },
      { id: "stoger", name: "Kevin Stöger", number: 8, sub: true },
      { id: "grillitsch", name: "Florian Grillitsch", number: 10, sub: true },
      { id: "ilsanker", name: "Stefan Ilsanker", number: 6, sub: true },
      { id: "strebinger", name: "Richard Strebinger", number: 12, sub: true },
      { id: "stankovic", name: "Cican Stanković", number: 13, sub: true },
      { id: "prodl", name: "Sebastian Prödl", number: 15, sub: true },
      { id: "posch", name: "Stefan Posch", number: 5, sub: true },
      { id: "lainer", name: "Stefan Lainer", number: 20, sub: true },
      { id: "laimer", name: "Konrad Laimer", number: 18, sub: true },
    ],
  },
  finalScore: { home: 4, away: 2 },
  events: [
    // Žulj's ball from the right (Walla).
    { type: "goal", team: "away", minute: 8, extra: 0, scorer: "arnautovic", assist: "zulj", ownGoal: false },
    // Header from Dasa's cross (Walla).
    { type: "goal", team: "home", minute: 34, extra: 0, scorer: "zahavi", assist: "dasa", ownGoal: false },
    // Header from Natcho's free kick into the box (Walla).
    { type: "goal", team: "home", minute: 45, extra: 0, scorer: "zahavi", assist: "natcho", ownGoal: false },
    // Left-foot shot after Dasa's pass (Walla).
    { type: "goal", team: "home", minute: 55, extra: 0, scorer: "zahavi", assist: "dasa", ownGoal: false },
    // Zahavi found Dabbur; a rebound after Lindner's save (Walla).
    { type: "goal", team: "home", minute: 66, extra: 0, scorer: "dabbur", assist: "zahavi", ownGoal: false },
    // Header from the rebound of Sabitzer's shot (Walla); Sabitzer's assist (the user).
    { type: "goal", team: "away", minute: 75, extra: 0, scorer: "arnautovic", assist: "sabitzer", ownGoal: false },
  ],
};
