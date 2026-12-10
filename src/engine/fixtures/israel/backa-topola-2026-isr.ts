// UEFA Nations League 2026-27, League B, Group 3: Republic of Ireland 1–1
// Israel, 4 October 2026, TSC Arena, Bačka Topola. Ireland were the home side,
// but the match was moved to Serbia (Times of Israel, Sport1) and played
// without a crowd (Sport1, ynetnews).
//
// Sources:
// - UEFA full-time report (uefa.com/newsfiles/UNL/2027/2047929_FR.pdf): venue,
//   XIs and full benches with numbers, scorers, minutes, the penalty.
// - ESPN line-ups page and report (gameId 401861124) and Sky Sports teams page
//   (554064): the same XIs, benches, numbers, scorers and minutes.
// - Sport1 (Maariv) report, in Hebrew, 101greatgoals and Flashscore reports:
//   how both goals came about.
// - ynetnews: scorers and minutes.
//
// Uncertain:
// - Dor Peretz's goal: Gloukh's shot deflected off Scales to him (ESPN, Sport1,
//   101greatgoals). Sky and Transfermarkt (checked by the user) list no assist,
//   so null.
// - ESPN's shot map contradicts its own scoreline (Parrott 36', Gloukh 47').
//   UEFA and all the other sources say Parrott 39' (penalty), Dor Peretz 47'.
// - Name spellings: UEFA "Mohammed Lawal", ESPN "Bosun Lawal" (used); UEFA
//   "Josh Keeley" (used), ESPN "Joshua"; UEFA "Gabi Kanichowsky", ESPN
//   "Gavriel" (used); ESPN "Stoioanov", UEFA and Sky "Stoinov" (used); Sky "Abu
//   Farhi", UEFA and ESPN "Abu Farchi" (used).

import type { Match } from "../../types";

export const backaTopola2026Isr: Match = {
  id: "2026-10-04-unl-group-irl-isr",
  pool: "daily",
  competitionId: "unl",
  competition: "UEFA Nations League — League B, Group 3",
  date: "2026-10-04",
  venue: "TSC Arena, Bačka Topola",
  // Hint: the first meeting (debrecen-2026-irl.ts), a week earlier; wording from
  // the user's idea. Approved by the user.
  hint: "Israel try to restore their pride after being humiliated by Ireland a week earlier.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 2, score: 3, scorers: 2 },
  homeTeam: {
    id: "irl",
    name: "Republic of Ireland",
    colors: { primary: "#169b62", secondary: "#ffffff" },
    players: [
      { id: "kelleher", name: "Caoimhín Kelleher", number: 1 },
      { id: "dunne", name: "Jimmy Dunne", number: 2 },
      { id: "scales", name: "Liam Scales", number: 3 },
      { id: "obrien", name: "Jake O'Brien", number: 5 },
      { id: "molumby", name: "Jayson Molumby", number: 6 },
      { id: "parrott", name: "Troy Parrott", number: 7 },
      { id: "knight", name: "Jason Knight", number: 8 },
      { id: "idah", name: "Adam Idah", number: 10 },
      { id: "coventry", name: "Conor Coventry", number: 14 },
      { id: "moylan", name: "Jack Moylan", number: 17 },
      { id: "manning", name: "Ryan Manning", number: 18 },
      { id: "lawal", name: "Bosun Lawal", number: 4, sub: true },
      { id: "cannon", name: "Thomas Cannon", number: 9, sub: true },
      { id: "azaz", name: "Finn Azaz", number: 11, sub: true },
      { id: "kitching", name: "Liam Kitching", number: 12, sub: true },
      { id: "bagan", name: "Joel Bagan", number: 13, sub: true },
      { id: "egan", name: "John Egan", number: 15, sub: true },
      { id: "oleary", name: "Max O'Leary", number: 16, sub: true },
      { id: "elding", name: "Owen Elding", number: 19, sub: true },
      { id: "ogbene", name: "Chiedozie Ogbene", number: 20, sub: true },
      { id: "vata", name: "Rocco Vata", number: 21, sub: true },
      { id: "phillips", name: "Killian Phillips", number: 22, sub: true },
      { id: "keeley", name: "Josh Keeley", number: 23, sub: true },
    ],
  },
  awayTeam: {
    id: "isr",
    name: "Israel",
    colors: { primary: "#0038b8", secondary: "#ffffff" },
    players: [
      { id: "tzur", name: "Assaf Tzur", number: 23 },
      { id: "revivo", name: "Roy Revivo", number: 3 },
      { id: "nachmias", name: "Idan Nachmias", number: 5 },
      { id: "dor-peretz", name: "Dor Peretz", number: 8 },
      { id: "gloukh", name: "Oscar Gloukh", number: 11 },
      { id: "stoinov", name: "Nikita Stoinov", number: 13 },
      { id: "e-peretz", name: "Eliel Peretz", number: 15 },
      { id: "feingold", name: "Ilay Feingold", number: 17 },
      { id: "turgeman", name: "Dor Turgeman", number: 19 },
      { id: "abada", name: "Liel Abada", number: 20 },
      { id: "azoulay", name: "Ethan Azoulay", number: 21 },
      { id: "eliasi", name: "Niv Eliasi", number: 1, sub: true },
      { id: "dasa", name: "Eli Dasa", number: 2, sub: true },
      { id: "gandelman", name: "Omri Gandelman", number: 6, sub: true },
      { id: "shua", name: "Yarden Shua", number: 7, sub: true },
      { id: "baribo", name: "Tai Baribo", number: 9, sub: true },
      { id: "solomon", name: "Manor Solomon", number: 10, sub: true },
      { id: "levi", name: "Yarin Levi", number: 12, sub: true },
      { id: "mizrahi", name: "Guy Mizrahi", number: 14, sub: true },
      { id: "kanichowsky", name: "Gavriel Kanichowsky", number: 16, sub: true },
      { id: "glazer", name: "Omri Glazer", number: 18, sub: true },
      { id: "abu-farchi", name: "Saied Abu Farchi", number: 22, sub: true },
    ],
  },
  finalScore: { home: 1, away: 1 },
  events: [
    // Penalty, given after a VAR check.
    { type: "goal", team: "home", minute: 39, extra: 0, scorer: "parrott", assist: null, ownGoal: false, kind: "penalty" },
    // Gloukh's shot hit Scales and fell to Dor Peretz, who scored one on one.
    { type: "goal", team: "away", minute: 47, extra: 0, scorer: "dor-peretz", assist: null, ownGoal: false },
  ],
};
